import { useEffect, useState } from 'react'

export type GraphicsTier = 'none' | 'low' | 'high'

/** Detects WebGL support and a rough performance tier, so 3D can be skipped or simplified. */
export function useGraphicsCapability(): GraphicsTier | null {
  const [tier, setTier] = useState<GraphicsTier | null>(null)
  useEffect(() => {
    let result: GraphicsTier = 'none'
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      if (gl) {
        const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
        const lowMemory = (nav.deviceMemory ?? 8) <= 2
        const fewCores = (navigator.hardwareConcurrency ?? 8) <= 2
        const saveData = nav.connection?.saveData === true
        const small = window.matchMedia('(max-width: 768px)').matches
        result = saveData || lowMemory || fewCores ? 'none' : small ? 'low' : 'high'
        ;(gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext()
      }
    } catch {
      result = 'none'
    }
    setTier(result)
  }, [])
  return tier
}
