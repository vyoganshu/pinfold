import { useEffect, useId, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  CircleDashed,
  Layers,
  ListChecks,
  MousePointer2,
  MousePointerClick,
  UserRoundCheck,
} from 'lucide-react'
import './walkthrough.css'

export type WalkthroughStep = {
  title: string
  detail: string
  Icon: LucideIcon
  Scene: ComponentType
}

export type WalkthroughProps = {
  variant?: 'default' | 'compact'
  layout?: 'row' | 'accordion'
  id?: string
  eyebrow?: ReactNode
  title?: ReactNode
  subheading?: ReactNode
  playback?: 'scroll' | 'interactive'
  items?: readonly WalkthroughStep[]
}

function PinScene() {
  return (
    <div className="wf-site">
      <div className="wf-top"><i /><i /><i /><span>sola.stay</span></div>
      <div className="wf-hotel">
        <div><strong>Sola</strong><span>Stay · Dining</span><b>Book a room</b></div>
        <span>A slower kind<br />of summer.</span>
        <span className="wf-number">1</span>
        <div className="wf-comment wf-float">
          <p><span className="wf-avatar">JL</span> Jamie Lee</p>
          Check dates first?
        </div>
        <MousePointer2 className="wf-cursor" stroke="white" fill="var(--accent)" />
      </div>
    </div>
  )
}

function GroupScene() {
  return (
    <div className="wf-group">
      <div className="wf-float wf-note"><span className="wf-avatar">JL</span>Show dates before booking?</div>
      <div className="wf-float wf-note"><span className="wf-avatar wf-blue">AS</span>“Book” feels too final.</div>
      <svg viewBox="0 0 300 46" aria-hidden="true"><path d="M88 0v8q0 12 12 12h100q12 0 12-12V0M150 20v23m-6-6 6 6 6-6" /></svg>
      <div className="wf-float wf-result">
        <p><Layers size={13} /> 2 related notes</p>
        <strong>Use “Check availability”.</strong>
      </div>
    </div>
  )
}

function AssignScene() {
  return (
    <div className="wf-ticket-wrap">
      <div className="wf-float wf-ticket">
        <p><ListChecks size={14} /> Sola / Homepage</p>
        <strong>Update booking button</strong>
        <div><CircleDashed size={14} />Priority<span>High</span></div>
        <div><CalendarDays size={14} />Due<span>Fri, May 16</span></div>
        <div><UserRoundCheck size={14} />Owner<span className="wf-person"><span className="wf-avatar wf-blue">AS</span>Alex</span></div>
      </div>
      <span className="wf-sent"><Check size={13} /> Task sent to Alex</span>
    </div>
  )
}

export const defaultSteps: readonly WalkthroughStep[] = [
  { title: 'Point to the exact spot', detail: 'Send a private link. Clients click anywhere on the page to leave feedback — no account required.', Icon: MousePointerClick, Scene: PinScene },
  { title: 'Bring related notes together', detail: 'Pinfold groups similar comments and suggests one clear edit, with every original note attached.', Icon: Layers, Scene: GroupScene },
  { title: 'Hand off the next edit', detail: 'Assign an owner, priority, and due date. The original pin travels straight into the task.', Icon: UserRoundCheck, Scene: AssignScene },
]

export function Walkthrough({
  variant = 'default',
  layout = 'row',
  id: sectionId = 'workflow',
  eyebrow = 'How it works',
  title = <>From first note<br />to final edit.</>,
  subheading = 'Every step happens inside one review link — visible at a glance, no guessing required.',
  playback = 'scroll',
  items = defaultSteps,
}: WalkthroughProps) {
  const [index, setActive] = useState(0)
  const [desktop, setDesktop] = useState(true)
  const trackRef = useRef<HTMLDivElement>(null)
  const rowRef = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const inView = useInView(layout === 'row' ? rowRef : preview, { margin: '64px' })
  const reduced = useReducedMotion()
  const id = useId()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)')
    const sync = () => setDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const scrollDriven = layout === 'accordion' && playback === 'scroll' && desktop && !reduced && items.length > 1
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (!scrollDriven) return
    const next = Math.min(items.length - 1, Math.max(0, Math.floor(value * items.length)))
    setActive(next)
  })

  if (!items.length) return null

  if (layout === 'row') {
    return (
      <section
        id={sectionId}
        className="wf-root wf-root--row section-space"
        data-variant={variant}
        aria-labelledby={id}
      >
        <div className="shell">
          <div className="wf-head">
            {eyebrow && <p className="wf-eyebrow">{eyebrow}</p>}
            <h2 id={id} className="section-title">{title}</h2>
            {subheading && <p className="body-text wf-subheading">{subheading}</p>}
          </div>
          <div className="wf-flow" ref={rowRef} data-paused={!inView}>
            {items.map(({ title: stepTitle, detail, Icon, Scene }, i) => (
              <div className="wf-flow__item" key={stepTitle}>
                <motion.article
                  className="wf-card"
                  initial={reduced ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={`wf-card__stage wf-card__stage--${i}`} aria-hidden="true">
                    <div className="wf-card__demo"><Scene /></div>
                  </div>
                  <div className="wf-card__meta">
                    <span className="wf-card__icon" aria-hidden="true"><Icon size={17} strokeWidth={1.85} /></span>
                    <h3>{stepTitle}</h3>
                  </div>
                  <p className="body-text">{detail}</p>
                </motion.article>
                {i < items.length - 1 && (
                  <div className="wf-connector" aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={1.9} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const active = Math.min(index, items.length - 1)
  const { Scene } = items[active]

  function chooseStep(i: number) {
    setActive(i)
    if (!scrollDriven || !trackRef.current) return
    const el = trackRef.current
    const maxScroll = el.offsetHeight - window.innerHeight
    if (maxScroll <= 0) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const target = top + ((i + 0.5) / items.length) * maxScroll
    window.scrollTo({ top: target, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section
      id={sectionId}
      className="wf-root"
      data-variant={variant}
      data-playback={scrollDriven ? 'scroll' : 'interactive'}
      aria-labelledby={id}
      style={{ '--wf-count': items.length } as React.CSSProperties}
    >
      <div className="wf-track" ref={trackRef}>
        <div className="wf-sticky section-space">
          <div className="shell wf-grid">
            <div>
              {eyebrow && <p className="wf-eyebrow">{eyebrow}</p>}
              <h2 id={id} className="section-title">{title}</h2>
              {subheading && <p className="body-text wf-subheading">{subheading}</p>}
              <div className="wf-steps-wrap">
                {scrollDriven && (
                  <div className="wf-rail" aria-hidden="true">
                    <motion.div className="wf-rail__fill" style={{ scaleY: scrollYProgress }} />
                  </div>
                )}
                <div className="wf-steps">
                  {items.map(({ title: stepTitle, detail, Icon }, i) => {
                    const isOpen = active === i
                    return (
                      <div className="wf-step" key={stepTitle} data-active={isOpen}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={id + '-step-' + i}
                          onClick={() => chooseStep(i)}
                        >
                          <span className="wf-step__icon" aria-hidden="true"><Icon size={19} strokeWidth={1.75} /></span>
                          <span className="wf-step__label">
                            <span className="wf-step__num" aria-hidden="true">0{i + 1}</span>
                            {stepTitle}
                          </span>
                          <ChevronDown size={17} strokeWidth={1.7} className="wf-step__chev" />
                        </button>
                        <div className="wf-step__panel" id={id + '-step-' + i} aria-hidden={!isOpen}>
                          <div><p className="body-text">{detail}</p></div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div ref={preview} className="wf-art" data-paused={!inView}>
              <div className="wf-stage-pill" aria-hidden="true">
                <span>0{active + 1}</span> / 0{items.length} · {items[active].title}
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  className="wf-demo"
                  aria-hidden="true"
                  initial={reduced ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, y: -14, scale: 0.98 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Scene />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
