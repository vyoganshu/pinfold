import { useId, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import './integrations.css'

// Inline vector marks keep the demo independent of image hosts.
export const defaultIntegrations: Integration[] = [
  {
    name: 'Figma',
    description: 'Pin feedback to the exact frame your client reviewed.',
    mark: <>
      <path fill="#F24E1E" d="M16 1h-5a5 5 0 0 0 0 10h5Z"/>
      <path fill="#FF7262" d="M16 1h5a5 5 0 0 1 0 10h-5Z"/>
      <path fill="#A259FF" d="M16 11h-5a5 5 0 0 0 0 10h5Z"/>
      <circle fill="#1ABCFE" cx="21" cy="16" r="5"/>
      <path fill="#0ACF83" d="M16 21h-5a5 5 0 1 0 5 5Z"/>
    </>,
  },
  {
    name: 'Linear',
    description: 'Turn a pin into an issue with the original screenshot attached.',
    mark: <path fill="#5855ED" d="M4.8 7.5a14 14 0 0 1 19.7 19.7ZM3.5 9.5l19 19q-1.4.7-3.2 1.15L2.35 12.7Q2.8 10.9 3.5 9.5ZM2 15.7 16.3 30A14 14 0 0 1 2 15.7Z"/>,
  },
  {
    name: 'Google Drive',
    description: 'Keep project files and approved exports in the same folder.',
    mark: <>
      <path fill="#0F9D58" d="M1 22 11.5 4h9L5.5 30Z"/>
      <path fill="#FFBA00" d="M11.5 4h9L31 22h-9Z"/>
      <path fill="#2684FC" d="M1 22h30l-4.5 8h-21Z"/>
      <path fill="#0066DA" d="M1 22h9l-4.5 8Z"/>
      <path fill="#EA4335" d="M22 22h9l-4.5 8Z"/>
      <path fill="#00832D" d="M11.5 4h9L16 12Z"/>
    </>,
  },
  {
    name: 'Trello',
    description: 'Send approved changes straight to your team’s Trello board.',
    mark: <>
      <rect fill="#1375E4" x="2" y="2" width="28" height="28" rx="5"/>
      <rect fill="#fff" x="6" y="6" width="8" height="18" rx="2"/>
      <rect fill="#fff" x="18" y="6" width="8" height="12" rx="2"/>
    </>,
  },
  {
    name: 'Asana',
    description: 'Assign each edit to a teammate with a due date in Asana.',
    mark: <g fill="#F45C72">
      <circle cx="16" cy="8" r="6.5"/><circle cx="8" cy="22" r="6.5"/><circle cx="24" cy="22" r="6.5"/>
    </g>,
  },
  {
    name: 'Dropbox',
    description: 'Attach the latest design file to a review without reuploading it.',
    mark: <path fill="#0061FF" d="m8 2 8 5-8 5-8-5Zm16 0 8 5-8 5-8-5ZM8 12l8 5-8 5-8-5Zm16 0 8 5-8 5-8-5Zm-8 9 8 5-8 5-8-5Z"/>,
  },
  {
    name: 'Slack',
    description: 'Collect feedback from a thread and post updates as edits ship.',
    mark: <>{['#36C5F0','#2EB67D','#ECB22E','#E01E5A'].map((color,i) =>
      <g key={color} fill={color} transform={`rotate(${90*i} 16 16)`}>
        <rect x="1" y="9" width="14" height="6" rx="3"/>
        <path d="M15 7h-3a3 3 0 1 1 3-3Z"/>
      </g>)}</>,
  },
  {
    name: 'Gmail',
    description: 'Pull client replies into the review alongside the original pins.',
    mark: <>
      <path fill="#4285F4" d="M1 10v15q0 2 2 2h4V14Z"/>
      <path fill="#34A853" d="M31 10v15q0 2-2 2h-4V14Z"/>
      <path fill="#EA4335" d="m7 7 9 7 9-7v8l-9 6-9-6Z"/>
      <path fill="#C5221F" d="M1 10V8Q1 3 5 5.5L7 7v8Z"/>
      <path fill="#FBBC04" d="M31 10V8q0-5-4-2.5L25 7v8Z"/>
    </>,
  },
  {
    name: 'Notion',
    description: 'Publish the decisions from each review to your project page.',
    mark: <g stroke="#191919" strokeWidth="1.8" strokeLinejoin="round">
      <path fill="#191919" d="M2 4 23 2l6 4v22L8 30l-6-6Z"/>
      <path fill="#fff" d="m2 4 21-2 6 4-21 2ZM8 8l21-2v22L8 30Z"/>
      <path fill="#191919" stroke="none" d="m11 12 5-.5 6 8.7v-8h-1.5v-1.3l5.2-.5v1.3l-1.5.4v12l-2.7.7-7-10v9l1.8.2v1.3l-5.3.4v-1.3l1.5-.4V13.4H11Z"/>
    </g>,
  },
  {
    name: 'Loom',
    description: 'Leave a walkthrough beside a pin when a sentence won’t do.',
    mark: <g stroke="#625DF5" strokeWidth="3.5">{Array.from({ length: 12 }, (_, i) =>
      <path key={i} d="M16 1v10" transform={`rotate(${i*30} 16 16)`}/>)}</g>,
  },
]

export type Integration = { name: string; description: string; mark: ReactNode }
export type IntegrationsProps = {
  variant?: 'default' | 'compact'
  id?: string
  title?: ReactNode
  /** Up to ten tools. Supply SVG children on a 32 × 32 grid for each mark. */
  items?: Integration[]
}

export function Integrations({
  variant = 'default',
  id = 'integrations',
  title = <>Your tools,<br/>in sync.</>,
  items = defaultIntegrations,
}: IntegrationsProps) {
  const stage = useRef<HTMLDivElement>(null)
  const headingId = useId()
  const descId = useId()
  const [active, select] = useState('')
  const lastScrollIdx = useRef(-1)
  const selected = items.find(tool => tool.name === active) ?? items[0]
  const split = Math.ceil(items.length * 0.6)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: items.length ? stage : undefined,
    offset: ['start end', 'end start'],
  })
  const turn = useTransform(scrollYProgress, [0, 1], [-52, 52])
  const reverse = useTransform(turn, angle => -angle)

  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (reduced || !items.length) return
    // Map middle scroll band cleanly so tools cycle noticeably while orbiting in view
    const norm = Math.max(0, Math.min(0.9999, (value - 0.12) / 0.76))
    const idx = Math.floor(norm * items.length)
    if (idx !== lastScrollIdx.current) {
      lastScrollIdx.current = idx
      select(items[idx].name)
    }
  })

  if (!selected) return null
  return (
    <section id={id} className={`pf-connect section-space pf-connect--${variant}`} aria-labelledby={headingId}>
      <div className="shell">
        <div className="pf-orbit" ref={stage}>
          <h2 className="section-title" id={headingId}>{title}</h2>
          {[items.slice(0, split), items.slice(split)].map((tools, ring) => (
            <motion.div key={ring} className={`pf-orbit__ring pf-orbit__ring--${ring}`}
              style={{ rotate: reduced ? 0 : ring ? reverse : turn }}>
              {tools.map((tool, i) => {
                const angle = ((i + (ring ? 0.5 : 0)) / tools.length) * 2 * Math.PI
                return (
                  <motion.div key={tool.name} className="pf-orbit__point" style={{
                    left: `${50 + 50 * Math.sin(angle)}%`,
                    top: `${50 - 50 * Math.cos(angle)}%`,
                    rotate: reduced ? 0 : ring ? turn : reverse,
                  }}>
                    <button type="button" className="pf-orbit__tool" aria-label={tool.name}
                      aria-pressed={selected === tool} aria-controls={descId}
                      onMouseEnter={() => select(tool.name)} onFocus={() => select(tool.name)} onClick={() => select(tool.name)}>
                      <svg viewBox="0 0 32 32" aria-hidden="true">{tool.mark}</svg>
                    </button>
                  </motion.div>
                )
              })}
            </motion.div>
          ))}
          <div className="pf-orbit__copy" id={descId} aria-live="polite" aria-atomic="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.name}
                initial={reduced ? undefined : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <strong>{selected.name}</strong>
                <p className="body-text">{selected.description}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
