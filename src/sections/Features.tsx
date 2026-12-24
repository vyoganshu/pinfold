import { useEffect, useId, useRef, useState, type ComponentType, type PointerEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronsLeftRight,
  Clock3,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import './features.css'

export type PreviewProps = { active: boolean }

export type FeatureItem = {
  title: string
  detail: string
  Preview: ComponentType<PreviewProps>
}

export type FeaturesProps = {
  variant?: 'default' | 'compact'
  layout?: 'spotlight' | 'grid'
  id?: string
  eyebrow?: ReactNode
  title?: ReactNode
  subheading?: ReactNode
  playback?: 'scroll' | 'interactive'
  items?: readonly FeatureItem[]
}

export function RevisionsPreview({ active }: PreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const interacted = useRef(false)
  const [pos, setPos] = useState(42)
  const [dragging, setDragging] = useState(false)
  const [moved, setMoved] = useState(false)

  useEffect(() => {
    if (interacted.current) return
    setPos(active ? 72 : 42)
  }, [active])

  function updateFromClientX(clientX: number) {
    const rect = frameRef.current?.getBoundingClientRect()
    if (!rect || !rect.width) return
    const next = Math.round(Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100)))
    interacted.current = true
    setMoved(true)
    setPos(next)
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
    updateFromClientX(e.clientX)
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging) return
    updateFromClientX(e.clientX)
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    if (!dragging) return
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  return (
    <div
      ref={frameRef}
      className="ft-compare"
      data-dragging={dragging}
      style={{ '--split': `${pos}%` } as React.CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <span className="ft-badge ft-badge--left" aria-hidden="true">v2</span>
      <span className="ft-badge ft-badge--right" aria-hidden="true">v3</span>
      <span className="ft-slider" aria-hidden="true">
        <span className="ft-handle"><ChevronsLeftRight size={16} /></span>
      </span>
      {!moved && <span className="ft-drag-hint" aria-hidden="true">Drag to compare</span>}
      <input
        type="range"
        className="ft-range"
        min={8}
        max={92}
        step={1}
        value={pos}
        aria-label="Compare v2 and v3 revisions"
        onChange={e => {
          interacted.current = true
          setMoved(true)
          setPos(Number(e.target.value))
        }}
        onPointerDown={e => e.stopPropagation()}
      />
    </div>
  )
}

export type DayStat = {
  label: string
  bars: readonly [number, number, number]
  count: number
  kind: 'open' | 'approved'
  summary: string
}

export const defaultWeeklyActivity: readonly DayStat[] = [
  { label: 'Mon', bars: [34, 52, 42], count: 6, kind: 'open', summary: '6 edits open' },
  { label: 'Tue', bars: [58, 92, 74], count: 10, kind: 'open', summary: '10 edits open' },
  { label: 'Wed', bars: [48, 68, 44], count: 7, kind: 'approved', summary: '7 edits approved' },
  { label: 'Thu', bars: [66, 98, 82], count: 12, kind: 'approved', summary: '12 edits approved' },
  { label: 'Fri', bars: [54, 46, 28], count: 8, kind: 'approved', summary: '8 edits approved' },
]

export function ActivityPreview({ active, data = defaultWeeklyActivity }: PreviewProps & { data?: readonly DayStat[] }) {
  const chosen = useRef(false)
  const [day, setDay] = useState(1)

  useEffect(() => {
    if (chosen.current) return
    setDay(active ? Math.min(3, data.length - 1) : Math.min(1, data.length - 1))
  }, [active, data.length])

  const current = data[day] ?? data[0]
  const tipLeft = Math.max(18, Math.min(82, ((day + 0.5) / data.length) * 100))

  return (
    <div className="ft-chart" role="group" aria-label="Weekly review activity by day">
      <div className="ft-tip" style={{ left: `${tipLeft}%` }} aria-live="polite" aria-atomic="true">
        <span className={`ft-tip__dot ft-tip__dot--${current.kind}`} aria-hidden="true" />
        <strong>{current.label}</strong>
        <span>{current.summary}</span>
      </div>
      <div className="ft-days">
        {data.map((item, i) => (
          <button
            key={item.label}
            type="button"
            className="ft-day"
            aria-pressed={day === i}
            aria-label={`${item.label}: ${item.summary}`}
            onClick={() => {
              chosen.current = true
              setDay(i)
            }}
          >
            <span className="ft-day__bars" aria-hidden="true">
              {item.bars.map((height, b) => (
                <span key={b} style={{ height: `${height}%`, transitionDelay: `${b * 35}ms` }} />
              ))}
            </span>
            <span className="ft-day__label">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function LinksPreview({ active }: PreviewProps) {
  const toggled = useRef(false)
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    if (toggled.current) return
    setExpired(active)
  }, [active])

  const Icon = expired ? ShieldCheck : LockKeyhole
  return (
    <button
      type="button"
      className="ft-lock"
      data-expired={expired}
      aria-pressed={expired}
      aria-label={expired ? 'Link expired. Click to preview active link.' : 'Link active with 24 hours left. Click to preview expired link.'}
      onClick={() => {
        toggled.current = true
        setExpired(prev => !prev)
      }}
    >
      <span className="ft-lock__icon" aria-hidden="true"><Icon size={30} strokeWidth={1.7} /></span>
      <span className="ft-lock__pill"><Clock3 size={12} aria-hidden="true" /> {expired ? 'Access expired' : '24 hours left'}</span>
    </button>
  )
}

const versions = ['v1', 'v2', 'v3'] as const

export function HistoryPreview({ active }: PreviewProps) {
  const [picked, setPicked] = useState<number | null>(null)
  return (
    <div className="ft-history" data-spread={active || picked !== null} role="group" aria-label="Revision snapshots">
      {versions.map((version, i) => (
        <button
          key={version}
          type="button"
          className={`ft-history__card ft-history__card--${i}`}
          data-picked={picked === i}
          aria-pressed={picked === i}
          aria-label={`Preview revision ${version}`}
          onClick={() => setPicked(prev => (prev === i ? null : i))}
        >
          <span>{version}</span>
        </button>
      ))}
    </div>
  )
}

export type DigestData = {
  rows: readonly [string, string]
  ctaLabel: string
  heading: string
  metrics: readonly { value: number | string; label: string }[]
  bullets: readonly string[]
}

export const defaultDigestData: DigestData = {
  rows: ['Jamie left a note', 'Alex approved an edit'],
  ctaLabel: 'Your daily summary',
  heading: 'Today’s digest',
  metrics: [
    { value: 3, label: 'notes' },
    { value: 2, label: 'approved' },
    { value: 1, label: 'urgent' },
  ],
  bullets: [
    'Booking button copy ready for sign-off',
    'Mobile arch crop updated in v3',
  ],
}

export function DigestPreview({ active, data = defaultDigestData }: PreviewProps & { data?: DigestData }) {
  const [expanded, setExpanded] = useState(false)

  if (expanded) {
    return (
      <div className="ft-digest ft-digest--open" role="region" aria-label="Daily digest summary">
        <div className="ft-digest__head">
          <strong><Bell size={14} aria-hidden="true" /> {data.heading}</strong>
          <button
            type="button"
            className="ft-digest__back"
            onClick={() => setExpanded(false)}
            aria-label="Back to activity feed"
          >
            <ArrowLeft size={12} aria-hidden="true" /> Back
          </button>
        </div>
        <div className="ft-digest__metrics" aria-label="Summary counts">
          {data.metrics.map(m => <span key={m.label}><b>{m.value}</b> {m.label}</span>)}
        </div>
        <ul className="ft-digest__list">
          {data.bullets.map(b => <li key={b}>{b}</li>)}
        </ul>
      </div>
    )
  }

  return (
    <div className="ft-digest" data-highlight={active}>
      <span className="ft-digest__row"><MessageCircle size={15} aria-hidden="true" /> {data.rows[0]}</span>
      <span className="ft-digest__row"><Check size={16} aria-hidden="true" /> {data.rows[1]}</span>
      <button
        type="button"
        className="ft-digest__cta"
        aria-expanded={expanded}
        onClick={() => setExpanded(true)}
      >
        <Bell size={15} aria-hidden="true" />
        <span>{data.ctaLabel}</span>
        <ArrowRight size={14} aria-hidden="true" className="ft-digest__arrow" />
      </button>
    </div>
  )
}

export const defaultFeatures: readonly FeatureItem[] = [
  { title: 'Compare revisions', detail: 'Drag between two versions to inspect every change down to the crop.', Preview: RevisionsPreview },
  { title: 'Track review progress', detail: 'Click any day to spot open edits and approvals before launch.', Preview: ActivityPreview },
  { title: 'Private review links', detail: 'Set an expiry date so access ends when the review does.', Preview: LinksPreview },
  { title: 'Version history', detail: 'Revisit a previous design with the feedback it received.', Preview: HistoryPreview },
  { title: 'Daily digest', detail: 'Open one clean summary of comments, approvals, and replies.', Preview: DigestPreview },
]

export function Features({
  variant = 'default',
  layout = 'spotlight',
  id = 'features',
  eyebrow = 'Features',
  title = 'Keep every review on track.',
  subheading = 'Scroll through each capability — or click any item to try it live in the stage.',
  playback = 'scroll',
  items = defaultFeatures,
}: FeaturesProps) {
  const heading = useId()
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [desktop, setDesktop] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 921px)')
    const sync = () => setDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const scrollDriven = playback === 'scroll' && desktop && !reduced && items.length > 1
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  // A tab click owns the selection until its smooth scroll settles or the user intervenes.
  const destination = useRef<number | null>(null)
  useEffect(() => {
    const release = () => { destination.current = null }
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'resize']
    events.forEach(event => window.addEventListener(event, release, { passive: true }))
    return () => events.forEach(event => window.removeEventListener(event, release))
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (!scrollDriven) return
    if (destination.current !== null) {
      if (Math.abs(value - destination.current) > 0.003) return
      destination.current = null
    }
    const next = Math.min(items.length - 1, Math.max(0, Math.floor(value * items.length)))
    setIndex(next)
  })

  if (!items.length) return null
  const active = Math.min(index, items.length - 1)
  const ActiveItem = items[active]
  const ActivePreview = ActiveItem.Preview

  function jumpTo(i: number) {
    setIndex(i)
    if (!scrollDriven || !trackRef.current) return
    const el = trackRef.current
    const maxScroll = el.offsetHeight - window.innerHeight
    if (maxScroll <= 0) return
    const top = el.getBoundingClientRect().top + window.scrollY
    destination.current = (i + 0.5) / items.length
    const target = top + destination.current * maxScroll
    if (Math.abs(window.scrollY - target) < 1) destination.current = null
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
  }

  if (layout === 'grid') {
    return (
      <section id={id} className="ft-root ft-root--grid section-space" data-variant={variant} aria-labelledby={heading}>
        <div className="shell">
          <div className="ft-header">
            {eyebrow && <p className="ft-eyebrow">{eyebrow}</p>}
            <h2 className="section-title" id={heading}>{title}</h2>
            {subheading && <p className="body-text ft-subheading">{subheading}</p>}
          </div>
          <div className="ft-grid">
            {items.map(({ title: cardTitle, detail, Preview }, i) => (
              <article key={cardTitle} className="ft-card">
                <div className="ft-card__art"><Preview active={i === active} /></div>
                <div className="ft-card__copy">
                  <span className="ft-step-tag" aria-hidden="true">0{i + 1}</span>
                  <h3>{cardTitle}</h3>
                </div>
                <p className="body-text">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id={id}
      className="ft-root ft-root--spotlight"
      data-variant={variant}
      data-playback={scrollDriven ? 'scroll' : 'interactive'}
      aria-labelledby={heading}
      style={{ '--ft-count': items.length } as React.CSSProperties}
    >
      <div className="ft-track" ref={trackRef}>
        <div className="ft-sticky section-space">
          <div className="shell">
            <div className="ft-split">
              <div className="ft-split__list">
                {eyebrow && <p className="ft-eyebrow">{eyebrow}</p>}
                <h2 className="section-title" id={heading}>{title}</h2>
                {subheading && <p className="body-text ft-subheading">{subheading}</p>}
                <div className="ft-nav" role="tablist" aria-label="Review features">
                  {items.map((item, i) => {
                    const isCurrent = active === i
                    return (
                      <div key={item.title} className="ft-row" data-active={isCurrent}>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          onClick={() => jumpTo(i)}
                        >
                          <span className="ft-row__num">0{i + 1}</span>
                          <span className="ft-row__title">{item.title}</span>
                          <ArrowRight size={15} className="ft-row__arrow" aria-hidden="true" />
                        </button>
                        <div className="ft-row__panel" aria-hidden={!isCurrent}>
                          <div><p className="body-text">{item.detail}</p></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="ft-stage" role="tabpanel" aria-label={ActiveItem.title}>
                <div className="ft-stage__bar">
                  <span className="ft-stage__label">
                    <b>0{active + 1}</b> / 0{items.length} · {ActiveItem.title}
                  </span>
                  <div className="ft-stage__dots" aria-hidden="true">
                    {items.map((item, i) => (
                      <span key={item.title} data-active={i === active} data-past={i < active} />
                    ))}
                  </div>
                </div>
                <div className="ft-stage__canvas">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={active}
                      className="ft-stage__body"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5, pointerEvents: 'none', transition: {duration: reduced ? 0 : 0.17} }}
                      transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ActivePreview active />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Mobile stacked sharp fallback (visible <= 920px) */}
            <div className="ft-mobile-list">
              {eyebrow && <p className="ft-eyebrow">{eyebrow}</p>}
              <h2 className="section-title">{title}</h2>
              {subheading && <p className="body-text ft-subheading">{subheading}</p>}
              <div className="ft-grid ft-grid--mobile">
                {items.map(({ title: cardTitle, detail, Preview }, i) => (
                  <article key={cardTitle} className="ft-card">
                    <div className="ft-card__art"><Preview active /></div>
                    <div className="ft-card__copy">
                      <span className="ft-step-tag" aria-hidden="true">0{i + 1}</span>
                      <h3>{cardTitle}</h3>
                    </div>
                    <p className="body-text">{detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
