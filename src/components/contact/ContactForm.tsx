import { useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { Check, CircleExclamationPoint, Copy, Info, MailOpen, Send } from 'lucide-react'
import { Button } from '../common/ui'
import { WhatsAppIcon } from '../common/BrandIcons'
import { mailtoLink, personal, whatsappLink } from '../../data/personal'
import { trackEvent } from '../../utils/analytics'

/**
 * Static contact form: no data leaves the browser from this site.
 * Submitting builds a prefilled mailto: draft (or a WhatsApp message) that the
 * visitor reviews and sends from their own app.
 */

export const PROJECT_TYPES = [
  'Web Application',
  'Mobile Application',
  'Backend Development',
  'Bug Fixing',
  'SaaS Development',
  'Other',
] as const

export const BUDGETS = ['Under $100', '$100–$250', '$250–$500', '$500–$1,000', '$1,000+', 'Not decided'] as const

/** Maps service ids (services.ts) from `?service=` to a project type. */
const SERVICE_TO_TYPE: Record<string, (typeof PROJECT_TYPES)[number]> = {
  'fullstack-web': 'Web Application',
  'flutter-app': 'Mobile Application',
  backend: 'Backend Development',
  'web-bug-fixing': 'Bug Fixing',
  'flutter-bug-fixing': 'Bug Fixing',
  saas: 'SaaS Development',
}

const DESC_MIN = 20
const DESC_MAX = 2000
/** Keep the mailto body under this size; some mail clients/OSes truncate long URLs. */
const MAILTO_BODY_MAX = 1800
const WHATSAPP_DESC_MAX = 600

type Field = 'name' | 'email' | 'company' | 'projectType' | 'budget' | 'description'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>

const FIELD_ORDER: Field[] = ['name', 'email', 'company', 'projectType', 'budget', 'description']
const LABELS: Record<Field, string> = {
  name: 'Full Name',
  email: 'Business Email',
  company: 'Company Name',
  projectType: 'Project Type',
  budget: 'Estimated Budget',
  description: 'Project Description',
}

// Pragmatic email check (RFC 5322 is broader, but this rejects obvious mistakes).
const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/

/** Single-line fields: strip CR/LF (header-injection hygiene) and collapse whitespace. */
const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').replace(/\s{2,}/g, ' ').trim()
/** Multi-line field: normalise newlines, drop control chars except \n and \t. */
const multiLine = (s: string) =>
  s
    .replace(/\r\n?/g, '\n')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
    .trim()

const clean = (v: Values): Values => ({
  name: oneLine(v.name),
  email: oneLine(v.email),
  company: oneLine(v.company),
  projectType: oneLine(v.projectType),
  budget: oneLine(v.budget),
  description: multiLine(v.description),
})

const validateField = (field: Field, raw: Values): string | undefined => {
  const v = clean(raw)
  switch (field) {
    case 'name':
      if (!v.name) return 'Please enter your full name.'
      if (v.name.length < 2) return 'Name looks too short.'
      return undefined
    case 'email':
      if (!v.email) return 'Please enter your email address.'
      if (!EMAIL_RE.test(v.email)) return 'Please enter a valid email address, e.g. name@company.com.'
      return undefined
    case 'company':
      return undefined
    case 'projectType':
      return (PROJECT_TYPES as readonly string[]).includes(v.projectType) ? undefined : 'Please choose a project type.'
    case 'budget':
      return (BUDGETS as readonly string[]).includes(v.budget) ? undefined : 'Please choose an estimated budget.'
    case 'description':
      if (!v.description) return 'Please describe your project.'
      if (v.description.length < DESC_MIN) return `Please add a little more detail (at least ${DESC_MIN} characters).`
      if (v.description.length > DESC_MAX) return `Please keep it under ${DESC_MAX} characters.`
      return undefined
  }
}

const validateAll = (v: Values): Errors => {
  const errs: Errors = {}
  for (const f of FIELD_ORDER) {
    const e = validateField(f, v)
    if (e) errs[f] = e
  }
  return errs
}

const buildSubject = (v: Values) => `Project inquiry: ${v.projectType} — ${v.name}`

const buildBody = (v: Values, description: string, truncated = false) =>
  [
    'Hello Akshay,',
    '',
    "I'd like to discuss a project with you.",
    '',
    `Name:             ${v.name}`,
    `Email:            ${v.email}`,
    `Company:          ${v.company || '—'}`,
    `Project type:     ${v.projectType}`,
    `Estimated budget: ${v.budget}`,
    '',
    'Project description:',
    description,
    ...(truncated ? ['', '[Description shortened to fit an email link — please paste the full text here.]'] : []),
    '',
    'Best regards,',
    v.name,
  ].join('\n')

const buildMailto = (v: Values) => {
  const subject = buildSubject(v)
  const full = buildBody(v, v.description)
  if (full.length <= MAILTO_BODY_MAX) return { href: mailtoLink(subject, full), truncated: false }
  const overhead = buildBody(v, '', true).length
  const room = Math.max(200, MAILTO_BODY_MAX - overhead - 1)
  const short = `${v.description.slice(0, room).trimEnd()}…`
  return { href: mailtoLink(subject, buildBody(v, short, true)), truncated: true }
}

const buildWhatsApp = (v: Values) => {
  const desc = v.description.length > WHATSAPP_DESC_MAX ? `${v.description.slice(0, WHATSAPP_DESC_MAX).trimEnd()}…` : v.description
  return [
    `Hi Akshay, I'm ${v.name}${v.company ? ` from ${v.company}` : ''} (${v.email}).`,
    `Project: ${v.projectType} · Budget: ${v.budget}`,
    '',
    desc,
  ].join('\n')
}

/** Clipboard with a fallback for older browsers / insecure contexts. */
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}

type Status = { kind: 'email'; truncated: boolean } | { kind: 'whatsapp'; href: string } | null

export default function ContactForm() {
  const uid = useId()
  const [params] = useSearchParams()
  const preset = SERVICE_TO_TYPE[params.get('service') ?? ''] ?? ''

  const [values, setValues] = useState<Values>({
    name: '',
    email: '',
    company: '',
    projectType: preset,
    budget: '',
    description: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [showSummary, setShowSummary] = useState(false)
  const [status, setStatus] = useState<Status>(null)
  const [copied, setCopied] = useState<'message' | 'email' | 'fail' | null>(null)

  const refs = useRef<Partial<Record<Field, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>>>({})
  const statusRef = useRef<HTMLDivElement>(null)

  const id = (f: Field) => `${uid}-${f}`
  const errId = (f: Field) => `${uid}-${f}-error`

  const onChange = (f: Field) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [f]: e.target.value }
    setValues(next)
    // Re-validate live only after the field has been visited, so errors clear as the user fixes them.
    if (touched[f]) setErrors((prev) => ({ ...prev, [f]: validateField(f, next) }))
  }

  const onBlur = (f: Field) => () => {
    setTouched((t) => ({ ...t, [f]: true }))
    setErrors((prev) => ({ ...prev, [f]: validateField(f, values) }))
  }

  /** Validates everything; on failure shows the summary and focuses the first invalid field. */
  const runValidation = (): Values | null => {
    const errs = validateAll(values)
    setErrors(errs)
    setTouched(Object.fromEntries(FIELD_ORDER.map((f) => [f, true])))
    const first = FIELD_ORDER.find((f) => errs[f])
    if (first) {
      setShowSummary(true)
      setStatus(null)
      refs.current[first]?.focus()
      return null
    }
    setShowSummary(false)
    return clean(values)
  }

  const focusStatus = () => requestAnimationFrame(() => statusRef.current?.focus())

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const v = runValidation()
    if (!v) return
    const { href, truncated } = buildMailto(v)
    trackEvent('contact_form', { method: 'email', project_type: v.projectType })
    setCopied(null)
    setStatus({ kind: 'email', truncated })
    focusStatus()
    window.location.href = href
  }

  const onWhatsApp = () => {
    const v = runValidation()
    if (!v) return
    const href = whatsappLink(buildWhatsApp(v))
    trackEvent('contact_form', { method: 'whatsapp', project_type: v.projectType })
    setCopied(null)
    setStatus({ kind: 'whatsapp', href })
    focusStatus()
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  const doCopy = async (what: 'message' | 'email') => {
    const v = clean(values)
    const text = what === 'email' ? personal.contact.email : `Subject: ${buildSubject(v)}\n\n${buildBody(v, v.description)}`
    setCopied((await copyText(text)) ? what : 'fail')
  }

  const fieldClass = (f: Field) => `input ${errors[f] ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/20' : ''}`

  const a11y = (f: Field, extra?: string) => ({
    id: id(f),
    name: f,
    'aria-invalid': errors[f] ? true : undefined,
    'aria-describedby': [errors[f] ? errId(f) : '', extra ?? ''].filter(Boolean).join(' ') || undefined,
    onChange: onChange(f),
    onBlur: onBlur(f),
  })

  const label = (f: Field, required = false) => (
    <label htmlFor={id(f)} className="mb-2 block text-sm font-medium text-slate-200">
      {LABELS[f]}{' '}
      {required ? (
        <span className="text-cyan-300" aria-hidden>
          *
        </span>
      ) : (
        <span className="text-xs font-normal text-slate-500">(optional)</span>
      )}
    </label>
  )

  const errorText = (f: Field) =>
    errors[f] ? (
      <p id={errId(f)} className="mt-2 flex items-start gap-1.5 text-xs text-rose-300">
        <CircleExclamationPoint size={14} className="mt-px shrink-0" aria-hidden />
        {errors[f]}
      </p>
    ) : null

  const errorList = FIELD_ORDER.filter((f) => errors[f])
  const descLen = values.description.length
  const counterId = `${uid}-description-counter`

  return (
    <div>
      <form noValidate onSubmit={onSubmit} aria-labelledby={`${uid}-title`} className="space-y-5">
        <div>
          <h2 id={`${uid}-title`} className="h-display text-2xl">
            Tell me about your project
          </h2>
          <p className="mt-2 flex items-start gap-2 text-sm text-slate-400">
            <Info size={16} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden />
            This form opens your email app — no data is stored on this website.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Fields marked <span className="text-cyan-300">*</span> are required.
          </p>
        </div>

        {showSummary && errorList.length > 0 && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            <p className="font-semibold">
              Please fix {errorList.length} {errorList.length === 1 ? 'field' : 'fields'}:
            </p>
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {errorList.map((f) => (
                <li key={f}>
                  <a
                    href={`#${id(f)}`}
                    className="underline decoration-rose-300/50 underline-offset-2 hover:text-white"
                    onClick={(e) => {
                      e.preventDefault()
                      refs.current[f]?.focus()
                    }}
                  >
                    {LABELS[f]}
                  </a>
                  : {errors[f]}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            {label('name', true)}
            <input
              {...a11y('name')}
              ref={(el) => {
                refs.current.name = el
              }}
              type="text"
              autoComplete="name"
              required
              aria-required
              maxLength={100}
              value={values.name}
              placeholder="Jane Smith"
              className={fieldClass('name')}
            />
            {errorText('name')}
          </div>
          <div>
            {label('email', true)}
            <input
              {...a11y('email')}
              ref={(el) => {
                refs.current.email = el
              }}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              aria-required
              maxLength={254}
              value={values.email}
              placeholder="jane@company.com"
              className={fieldClass('email')}
            />
            {errorText('email')}
          </div>
        </div>

        <div>
          {label('company')}
          <input
            {...a11y('company')}
            ref={(el) => {
              refs.current.company = el
            }}
            type="text"
            autoComplete="organization"
            maxLength={120}
            value={values.company}
            placeholder="Acme Inc."
            className={fieldClass('company')}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            {label('projectType', true)}
            <select
              {...a11y('projectType')}
              ref={(el) => {
                refs.current.projectType = el
              }}
              required
              aria-required
              value={values.projectType}
              className={`${fieldClass('projectType')} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20fill='none'%20stroke='%2394a3b8'%20stroke-width='2'%3E%3Cpath%20d='m4%206%204%204%204-4'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
            >
              <option value="" disabled>
                Select a project type
              </option>
              {PROJECT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {errorText('projectType')}
          </div>
          <div>
            {label('budget', true)}
            <select
              {...a11y('budget')}
              ref={(el) => {
                refs.current.budget = el
              }}
              required
              aria-required
              value={values.budget}
              className={`${fieldClass('budget')} appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='16'%20height='16'%20fill='none'%20stroke='%2394a3b8'%20stroke-width='2'%3E%3Cpath%20d='m4%206%204%204%204-4'/%3E%3C/svg%3E")] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}
            >
              <option value="" disabled>
                Select a budget range
              </option>
              {BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            {errorText('budget')}
          </div>
        </div>

        <div>
          {label('description', true)}
          <textarea
            {...a11y('description', counterId)}
            ref={(el) => {
              refs.current.description = el
            }}
            required
            aria-required
            rows={6}
            minLength={DESC_MIN}
            maxLength={DESC_MAX}
            value={values.description}
            placeholder="What are you building, what's the timeline, and where do you need help?"
            className={`${fieldClass('description')} min-h-36 resize-y leading-relaxed`}
          />
          <div className="mt-2 flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              {errorText('description')}
            </div>
            <p
              id={counterId}
              className={`shrink-0 font-mono text-xs ${descLen >= DESC_MAX ? 'text-rose-300' : descLen > DESC_MAX * 0.9 ? 'text-amber-300' : 'text-slate-500'}`}
            >
              {descLen} / {DESC_MAX}
              <span className="sr-only"> characters used, minimum {DESC_MIN}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row">
          <Button type="submit" className="sm:flex-1">
            <Send size={16} aria-hidden />
            Open Email Draft
          </Button>
          <Button type="button" variant="secondary" onClick={onWhatsApp} className="sm:flex-1">
            <WhatsAppIcon size={16} className="text-[#25D366]" />
            Send via WhatsApp instead
          </Button>
        </div>
      </form>

      <div aria-live="polite">
        {status && (
          <div
            ref={statusRef}
            tabIndex={-1}
            className="mt-6 rounded-2xl border border-cyan-400/25 bg-cyan-400/[0.06] p-5 text-sm text-slate-300 outline-none"
          >
            {status.kind === 'email' ? (
              <>
                <p className="flex items-start gap-2 font-semibold text-white">
                  <MailOpen size={18} className="mt-px shrink-0 text-cyan-300" aria-hidden />
                  Your email app should open with a prefilled draft.
                </p>
                <p className="mt-2">
                  Review it and press Send to reach me. Nothing is sent from this website.
                </p>
                {status.truncated && (
                  <p className="mt-3 rounded-lg border border-amber-300/30 bg-amber-300/10 px-3 py-2 text-amber-200">
                    Your description was too long for an email link, so the draft contains a shortened version. Use “Copy full
                    message” below and paste the full text into the draft before sending.
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="flex items-start gap-2 font-semibold text-white">
                  <WhatsAppIcon size={18} className="mt-px shrink-0 text-[#25D366]" />
                  WhatsApp should open in a new tab with your message prefilled.
                </p>
                <p className="mt-2">
                  Review it and press Send to reach me. Nothing is sent from this website.{' '}
                  <a
                    href={status.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-300 underline underline-offset-2 hover:text-white"
                  >
                    Open WhatsApp again
                  </a>
                  .
                </p>
              </>
            )}

            <div className="mt-4 border-t border-white/10 pt-4">
              <p className="text-slate-400">
                {status.kind === 'email'
                  ? 'Nothing opened, or no email app set up? Copy the message and send it from any email account to:'
                  : 'Prefer email? Copy the message and send it to:'}{' '}
                <span className="font-mono text-slate-200">{personal.contact.email}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="button" variant="secondary" className="px-4 py-2 text-xs" onClick={() => doCopy('message')}>
                  {copied === 'message' ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                  {copied === 'message' ? 'Message copied' : 'Copy full message'}
                </Button>
                <Button type="button" variant="secondary" className="px-4 py-2 text-xs" onClick={() => doCopy('email')}>
                  {copied === 'email' ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                  {copied === 'email' ? 'Email address copied' : 'Copy email address'}
                </Button>
              </div>
              <p className="sr-only" role="status">
                {copied === 'message' ? 'Message copied to clipboard.' : copied === 'email' ? 'Email address copied to clipboard.' : ''}
              </p>
              {copied === 'fail' && (
                <p className="mt-2 text-xs text-rose-300" role="alert">
                  Copy failed. Please select and copy the text manually.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
