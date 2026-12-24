import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Hero 3D scene: faceted crystal with a glowing core, wireframe shell, orbital rings,
 * floating shards and a particle field. Lazy-loaded; pauses when offscreen or the tab is hidden.
 */

export interface HeroSceneProps {
  tier: 'low' | 'high'
  reducedMotion: boolean
}

const CYAN = '#22d3ee'
const BLUE = '#3b82f6'
const VIOLET = '#8b5cf6'
const PALETTE = [CYAN, BLUE, VIOLET]

/** Deterministic PRNG so the layout is identical on every load. */
const mulberry32 = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5)
  t = Math.imul(t ^ (t >>> 15), t | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/** Soft radial sprite texture (glow + round particles). */
const makeRadialTexture = (inner: string, outer: string) => {
  const size = 128
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    g.addColorStop(0, inner)
    g.addColorStop(0.35, outer)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, size, size)
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/** Shared pointer + scroll state, read inside the frame loop (no React re-renders). */
interface InputState {
  px: number
  py: number
}

const damp = (current: number, target: number, lambda: number, dt: number) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt))

function Crystal({ reducedMotion }: { reducedMotion: boolean }) {
  const crystal = useRef<THREE.Mesh>(null)
  const shell = useRef<THREE.LineSegments>(null)
  const core = useRef<THREE.Mesh>(null)
  const glow = useRef<THREE.Sprite>(null)

  const edges = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.62, 1)
    const e = new THREE.EdgesGeometry(ico)
    ico.dispose()
    return e
  }, [])
  const glowTex = useMemo(() => makeRadialTexture('rgba(165,243,252,0.95)', 'rgba(59,130,246,0.28)'), [])

  useEffect(
    () => () => {
      edges.dispose()
      glowTex.dispose()
    },
    [edges, glowTex],
  )

  useFrame((state, delta) => {
    if (reducedMotion) return
    const dt = Math.min(delta, 0.1)
    const t = state.clock.elapsedTime
    if (crystal.current) {
      crystal.current.rotation.y += dt * 0.18
      crystal.current.rotation.x += dt * 0.07
    }
    if (shell.current) {
      shell.current.rotation.y -= dt * 0.08
      shell.current.rotation.z += dt * 0.04
    }
    const pulse = 1 + Math.sin(t * 1.6) * 0.06
    core.current?.scale.setScalar(pulse)
    glow.current?.scale.setScalar(3.1 * (1 + Math.sin(t * 1.6) * 0.08))
  })

  return (
    <group>
      <sprite ref={glow} scale={3.1} renderOrder={2}>
        <spriteMaterial map={glowTex} transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.9} />
      </sprite>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.38, 2]} />
        <meshBasicMaterial color="#cffafe" toneMapped={false} />
      </mesh>
      <mesh ref={crystal} rotation={[0.4, 0.2, 0]}>
        <icosahedronGeometry args={[1.12, 0]} />
        <meshPhysicalMaterial
          color="#1e3a8a"
          emissive="#2563eb"
          emissiveIntensity={0.32}
          metalness={0.35}
          roughness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.08}
          iridescence={0.7}
          iridescenceIOR={1.4}
          flatShading
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>
      <lineSegments ref={shell} geometry={edges}>
        <lineBasicMaterial color={CYAN} transparent opacity={0.32} blending={THREE.AdditiveBlending} depthWrite={false} />
      </lineSegments>
    </group>
  )
}

const RINGS = [
  { radius: 2.25, color: CYAN, rot: [1.2, 0.2, 0] as const, speed: 0.12, opacity: 0.55 },
  { radius: 2.7, color: VIOLET, rot: [1.75, -0.45, 0.3] as const, speed: -0.08, opacity: 0.45 },
  { radius: 3.15, color: BLUE, rot: [0.9, 0.6, -0.2] as const, speed: 0.05, opacity: 0.3 },
]

function Rings({ reducedMotion }: { reducedMotion: boolean }) {
  const refs = useRef<(THREE.Group | null)[]>([])
  useFrame((_, delta) => {
    if (reducedMotion) return
    const dt = Math.min(delta, 0.1)
    for (let i = 0; i < RINGS.length; i++) {
      const g = refs.current[i]
      if (g) g.rotation.z += dt * RINGS[i].speed
    }
  })
  return (
    <>
      {RINGS.map((r, i) => (
        <group key={i} rotation={[r.rot[0], r.rot[1], r.rot[2]]}>
          <group ref={(el) => void (refs.current[i] = el)}>
            <mesh>
              <torusGeometry args={[r.radius, 0.007, 6, 160]} />
              <meshBasicMaterial color={r.color} transparent opacity={r.opacity} toneMapped={false} />
            </mesh>
            {/* small satellite riding the ring */}
            <mesh position={[r.radius, 0, 0]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshBasicMaterial color={r.color} toneMapped={false} />
            </mesh>
          </group>
        </group>
      ))}
    </>
  )
}

interface ShardSpec {
  kind: 0 | 1 | 2
  pos: [number, number, number]
  rot: [number, number, number]
  scale: number
  speed: number
  phase: number
  color: string
}

function Shards({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const geos = useMemo(
    () => [new THREE.TetrahedronGeometry(1, 0), new THREE.OctahedronGeometry(1, 0), new THREE.BoxGeometry(1.2, 1.2, 1.2)],
    [],
  )
  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos])

  const specs = useMemo<ShardSpec[]>(() => {
    const rand = mulberry32(7)
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + rand() * 0.5
      const r = 3.1 + rand() * 1.4
      return {
        kind: (i % 3) as 0 | 1 | 2,
        pos: [Math.cos(angle) * r, (rand() - 0.5) * 3.2, Math.sin(angle) * r * 0.6 - 0.6],
        rot: [rand() * Math.PI, rand() * Math.PI, 0],
        scale: 0.1 + rand() * 0.14,
        speed: 0.3 + rand() * 0.5,
        phase: rand() * Math.PI * 2,
        color: PALETTE[i % PALETTE.length],
      }
    })
  }, [count])

  const refs = useRef<(THREE.Mesh | null)[]>([])

  useFrame((state, delta) => {
    if (reducedMotion) return
    const dt = Math.min(delta, 0.1)
    const t = state.clock.elapsedTime
    for (let i = 0; i < specs.length; i++) {
      const m = refs.current[i]
      if (!m) continue
      const s = specs[i]
      m.rotation.x += dt * s.speed * 0.6
      m.rotation.y += dt * s.speed
      m.position.y = s.pos[1] + Math.sin(t * s.speed + s.phase) * 0.18
    }
  })

  return (
    <>
      {specs.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => void (refs.current[i] = el)}
          geometry={geos[s.kind]}
          position={s.pos}
          rotation={s.rot}
          scale={s.scale}
        >
          <meshStandardMaterial
            color={s.color}
            emissive={s.color}
            emissiveIntensity={0.25}
            metalness={0.6}
            roughness={0.25}
            flatShading
          />
        </mesh>
      ))}
    </>
  )
}

function Particles({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const points = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const rand = mulberry32(42)
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const c = new THREE.Color()
    for (let i = 0; i < count; i++) {
      // Points in a spherical shell, flattened slightly on z.
      const r = 3.6 + rand() * 6
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7
      pos[i * 3 + 2] = r * Math.cos(phi) * 0.6 - 2
      c.set(PALETTE[i % PALETTE.length]).lerp(new THREE.Color('#ffffff'), rand() * 0.35)
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('color', new THREE.BufferAttribute(col, 3))
    return g
  }, [count])
  const dot = useMemo(() => makeRadialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0.45)'), [])
  useEffect(
    () => () => {
      geometry.dispose()
      dot.dispose()
    },
    [geometry, dot],
  )

  useFrame((_, delta) => {
    if (reducedMotion || !points.current) return
    points.current.rotation.y += Math.min(delta, 0.1) * 0.015
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        size={0.07}
        sizeAttenuation
        vertexColors
        map={dot}
        transparent
        opacity={0.75}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/** Orbiting colored point lights for moving highlights on the facets. */
function DynamicLights({ reducedMotion }: { reducedMotion: boolean }) {
  const a = useRef<THREE.PointLight>(null)
  const b = useRef<THREE.PointLight>(null)
  useFrame((state) => {
    if (reducedMotion) return
    const t = state.clock.elapsedTime * 0.45
    a.current?.position.set(Math.cos(t) * 4, Math.sin(t * 0.7) * 2, Math.sin(t) * 4)
    b.current?.position.set(Math.cos(t + Math.PI) * 4, -Math.sin(t * 0.6) * 2, Math.sin(t + Math.PI) * 4)
  })
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 6]} intensity={1.1} color="#e0f2fe" />
      <pointLight ref={a} position={[4, 1, 2]} intensity={28} distance={14} color={CYAN} />
      <pointLight ref={b} position={[-4, -1, 2]} intensity={28} distance={14} color={VIOLET} />
      <pointLight position={[0, -3, 3]} intensity={10} distance={10} color={BLUE} />
    </>
  )
}

/** Pointer parallax on the scene group + scroll-driven camera dolly. */
function Rig({ input, reducedMotion, children }: { input: RefObject<InputState>; reducedMotion: boolean; children: ReactNode }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (reducedMotion) return
    const dt = Math.min(delta, 0.1)
    const g = group.current
    const { px, py } = input.current
    if (g) {
      g.rotation.y = damp(g.rotation.y, px * 0.45, 3, dt)
      g.rotation.x = damp(g.rotation.x, -py * 0.3, 3, dt)
    }
    const progress = Math.min(Math.max(window.scrollY / Math.max(window.innerHeight, 1), 0), 1.5)
    const cam = state.camera
    cam.position.z = damp(cam.position.z, 7 + progress * 2.4, 4, dt)
    cam.position.y = damp(cam.position.y, -progress * 1.4 + py * 0.25, 4, dt)
    cam.position.x = damp(cam.position.x, px * 0.35, 4, dt)
    cam.lookAt(0, -progress * 0.6, 0)
  })
  return <group ref={group}>{children}</group>
}

export default function HeroScene({ tier, reducedMotion }: HeroSceneProps) {
  const wrapper = useRef<HTMLDivElement>(null)
  const input = useRef<InputState>({ px: 0, py: 0 })
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(() => typeof document === 'undefined' || !document.hidden)
  const [contextLost, setContextLost] = useState(false)

  // Pause when scrolled offscreen.
  useEffect(() => {
    const el = wrapper.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Pause when the tab is hidden.
  useEffect(() => {
    const onVis = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // Pointer parallax (window-level, so content overlaying the canvas doesn't block it).
  useEffect(() => {
    if (reducedMotion) return
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      input.current.px = (e.clientX / window.innerWidth) * 2 - 1
      input.current.py = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reducedMotion])

  // Surface context loss to the parent error boundary (falls back to the CSS hero).
  if (contextLost) throw new Error('WebGL context lost')

  const high = tier === 'high'
  const frameloop = reducedMotion ? 'demand' : inView && pageVisible ? 'always' : 'never'

  return (
    <div ref={wrapper} className="h-full w-full" aria-hidden="true">
      <Canvas
        frameloop={frameloop}
        dpr={high ? [1, 2] : [1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        camera={{ position: [0, 0, 7], fov: 45, near: 0.1, far: 60 }}
        style={{ pointerEvents: 'none' }}
        fallback={null}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault()
            setContextLost(true)
          })
        }}
      >
        <DynamicLights reducedMotion={reducedMotion} />
        <Rig input={input} reducedMotion={reducedMotion}>
          {/* On wide screens, nudge the object right so it clears the headline. */}
          <group rotation={[0.15, -0.35, 0]} position={[typeof window !== 'undefined' && window.innerWidth >= 1024 ? 0.9 : 0, 0, 0]}>
            <Crystal reducedMotion={reducedMotion} />
            <Rings reducedMotion={reducedMotion} />
            <Shards count={high ? 10 : 5} reducedMotion={reducedMotion} />
          </group>
          <Particles count={high ? 900 : 320} reducedMotion={reducedMotion} />
        </Rig>
      </Canvas>
    </div>
  )
}
