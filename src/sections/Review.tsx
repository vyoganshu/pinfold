import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Layers,
  ListChecks,
  ListFilter,
  Merge,
  MessageSquare,
  Monitor,
  MousePointer2,
  Share2,
  SlidersHorizontal,
} from 'lucide-react'
import { Mark } from '../ui'
import './review.css'

export type ReviewThread = {
  id: number
  anchor: string
  name: string
  initials: string
  time: string
  comment: string
  priority: string
  edit: string
}

export type ReviewReply = {
  author: string
  shortName: string
  initials: string
  text: string
}

export type ReviewLabels = {
  share?: string
  feedbackTab?: string
  editsTab?: string
  prioritize?: string
  backToFeedback?: string
  merging?: string
  playingNote?: string
  interactiveNote?: string
}

export type ReviewProject = {
  name?: string
  page?: string
  version?: string
  headline?: readonly [string, string]
  imageUrl?: string
  menuItems?: readonly string[]
  ctaLabel?: string
  status?: string
  viewport?: string
  zoom?: string
}

export const defaultReviewThreads: readonly ReviewThread[] = [
  {
    id: 1, anchor: 'Booking button', name: 'Jamie Lee', initials: 'JL', time: '8m',
    comment: 'Can we show available dates before booking?',
    priority: 'High', edit: 'Change “Book a room” to “Check availability”.',
  },
  {
    id: 2, anchor: 'Hero photo', name: 'Maya Chen', initials: 'MC', time: '14m',
    comment: 'The arch gets cut off on my phone.',
    priority: 'Medium', edit: 'Keep the arch in frame on mobile.',
  },
  {
    id: 3, anchor: 'Headline', name: 'Alex Silva', initials: 'AS', time: '21m',
    comment: 'Can we mention Mallorca in the headline?',
    priority: 'Low', edit: 'Add Mallorca to the headline.',
  },
]

export const defaultReviewReply: ReviewReply = {
  author: 'Sam Reed',
  shortName: 'Sam',
  initials: 'SR',
  text: 'Let me check dates first, too.',
}

export const defaultReviewLabels: Required<ReviewLabels> = {
  share: 'Share',
  feedbackTab: 'Feedback',
  editsTab: 'Edit list',
  prioritize: 'Prioritize edits',
  backToFeedback: 'Back to feedback',
  merging: 'Merging 2 related comments',
  playingNote: 'Playing review walkthrough — controls unlock automatically',
  interactiveNote: 'Interactive — click any pin, tab, or note to explore',
}
const sequence = [
  ['idle', 1100], ['point', 850], ['type', 1650], ['send', 600],
  ['posted', 1200], ['merge', 1000], ['edits', 2200],
] as const

function useWalkthrough(active: boolean, replyLength: number, onFinish: () => void) {
  const [index, setIndex] = useState(0)
  const [stage, duration] = sequence[index]!
  const [length, setLength] = useState(0)
  const elapsed = useRef(0)
  const onFinishRef = useRef(onFinish)
  onFinishRef.current = onFinish

  useEffect(() => {
    if (!active) return
    const start = performance.now()
    let stepDone = false
    const timer = window.setTimeout(() => {
      stepDone = true
      setLength(0)
      if (index === sequence.length - 1) {
        onFinishRef.current()
      } else {
        setIndex(n => n + 1)
      }
    }, Math.max(0, duration - elapsed.current))

    const typing = stage === 'type' ? window.setInterval(() => {
      setLength(n => Math.min(replyLength, n + 1))
    }, 48) : undefined

    return () => {
      clearTimeout(timer)
      clearInterval(typing)
      if (stepDone) {
        elapsed.current = 0
      } else {
        elapsed.current += performance.now() - start
      }
    }
  }, [active, duration, index, replyLength, stage])

  return { stage, length }
}

export type ReviewProps = {
  theme?: 'light' | 'midnight'
  minimal?: boolean
  variant?: 'animated' | 'static'
  project?: ReviewProject
  threads?: readonly ReviewThread[]
  reply?: ReviewReply
  labels?: ReviewLabels
}

export function Review({
  theme = 'light',
  minimal = false,
  variant = 'animated',
  project = {},
  threads = defaultReviewThreads,
  reply = defaultReviewReply,
  labels,
}: ReviewProps) {
  const {
    name = 'Sola',
    page = 'Homepage',
    version = 'v3',
    headline = ['A slower kind', 'of summer.'],
    imageUrl,
    menuItems = ['Stay', 'Dining', 'Experiences'],
    ctaLabel = 'Book a room',
    status = 'In review',
    viewport = 'Desktop · 1440',
    zoom = '100%',
  } = project
  const ui = { ...defaultReviewLabels, ...labels }
  const firstId = threads[0]?.id ?? 1
  const root = useRef<HTMLDivElement>(null)
  const visible = useInView(root, { amount: 0.25 })
  const reduced = useReducedMotion()
  const [foreground, setForeground] = useState(() => typeof document === 'undefined' || !document.hidden)
  const [finished, setFinished] = useState(() => variant === 'static')
  const [selection, setSelection] = useState(firstId)
  const [showEdits, setShowEdits] = useState(false)

  const handleFinish = () => {
    setFinished(true)
    setShowEdits(false)
    setSelection(firstId)
  }

  const interactive = finished || variant === 'static' || !!reduced
  const running = !interactive && visible && foreground
  const demo = useWalkthrough(running, reply.text.length, handleFinish)
  const stage = interactive ? 'done' : demo.stage
  const edits = interactive ? showEdits : stage === 'edits'
  const drafting = !interactive && (stage === 'type' || stage === 'send')
  const paired = interactive || stage === 'posted' || stage === 'merge' || stage === 'edits'

  useEffect(() => {
    const update = () => setForeground(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  function choose(id: number, mode: boolean) {
    if (!interactive) return
    setSelection(id)
    setShowEdits(mode)
  }

  return (
    <div
      className="pf-review"
      data-theme={theme}
      data-minimal={minimal}
      ref={root}
      data-scene={stage}
      data-running={running}
      data-locked={!interactive}
      role="group"
      aria-label={'Design review workspace for ' + name}
    >
      <div className="rv-bar">
        <span className="rv-logo"><Mark size={20} /></span>
        <span className="rv-rule" />
        <div className="rv-crumb">
          <span className="rv-name">{name}</span>
          <span className="rv-slash">/</span>
          <strong>{page}</strong>
          <small>{version}</small>
        </div>
        {!minimal && <div className="rv-toolbar-mid" aria-hidden="true">
          <span className="rv-chip"><Monitor size={13} /> {viewport}</span>
          <span className="rv-chip rv-chip--zoom">{zoom}</span>
        </div>}
        {!minimal && <div className="rv-team" aria-hidden="true">
          {threads.map(t => <span key={t.id} className={'rv-face rv-face-' + t.id}>{t.initials}</span>)}
        </div>}
        <span className="rv-status" aria-live="polite">{minimal && interactive ? 'Explore pins' : status}</span>
        {!minimal && <span className="rv-share" aria-hidden="true"><Share2 size={13} /> {ui.share}</span>}
      </div>

      <div className="rv-workspace">
        {!minimal && <aside className="rv-rail" aria-hidden="true">
          <span className="rv-rail__btn rv-rail__btn--active"><MousePointer2 size={15} /></span>
          <button type="button" tabIndex={-1} className={`rv-rail__btn ${!edits ? 'rv-rail__btn--sub' : ''}`}
            onClick={() => choose(selection, false)}>
            <MessageSquare size={15} />
          </button>
          <button type="button" tabIndex={-1} className={`rv-rail__btn ${edits ? 'rv-rail__btn--sub' : ''}`}
            onClick={() => choose(selection, true)}>
            <ListChecks size={15} />
          </button>
          <span className="rv-rail__btn"><Layers size={15} /></span>
          <span className="rv-rail__spacer" />
          <span className="rv-rail__btn"><SlidersHorizontal size={15} /></span>
        </aside>}

        <div className="rv-space" aria-disabled={!interactive}>
          <div className="rv-desk">
            <div className="rv-site" style={imageUrl ? { backgroundImage: 'var(--rv-shade), url(' + JSON.stringify(imageUrl) + ')' } : undefined}>
              <div className="rv-menu" aria-hidden="true">
                <span>{name}</span>
                {menuItems.map(item => <span key={item}>{item}</span>)}
                <span>{ctaLabel} <ArrowUpRight size="1em" /></span>
              </div>
              <div className="rv-title" aria-hidden="true">{headline[0]}<br />{headline[1]}</div>
              {threads.map(t => (
                <button
                  type="button"
                  key={t.id}
                  className="rv-pin"
                  data-pin={t.id}
                  tabIndex={interactive ? 0 : -1}
                  disabled={!interactive}
                  aria-label={'Pin ' + t.id + ', ' + t.anchor}
                  aria-pressed={selection === t.id}
                  onClick={() => choose(t.id, edits)}
                >
                  {t.id}
                </button>
              ))}
              {drafting && (
                <div className="rv-compose" aria-hidden="true">
                  <strong><span className="rv-face rv-face-4">{reply.initials}</span>{reply.author}</strong>
                  <div>{stage === 'send' ? reply.text : reply.text.slice(0, demo.length)}<span className="rv-caret" /></div>
                  <span className="rv-send"><ArrowUp size={15} /></span>
                </div>
              )}
              {!interactive && (
                <MousePointer2 className="rv-cursor" fill="var(--accent)" color="white" size={28} strokeWidth={1.4} aria-hidden="true" />
              )}
            </div>
          </div>

          <div className="rv-panel">
            <div className="rv-tabs" role="group" aria-label="Review mode">
              <button
                type="button"
                tabIndex={interactive ? 0 : -1}
                disabled={!interactive}
                aria-pressed={!edits}
                onClick={() => choose(selection, false)}
              >
                {ui.feedbackTab} <span>{paired ? threads.length + 1 : threads.length}</span>
              </button>
              <button
                type="button"
                tabIndex={interactive ? 0 : -1}
                disabled={!interactive}
                aria-pressed={edits}
                onClick={() => choose(selection, true)}
              >
                {minimal && stage === 'merge' ? ui.merging : ui.editsTab}
              </button>
            </div>
            <div className="rv-list" key={edits ? 'edits' : 'feedback'} data-edits={edits}>
              {threads.map(t => (
                <button
                  type="button"
                  key={t.id}
                  className="rv-note"
                  tabIndex={interactive ? 0 : -1}
                  disabled={!interactive}
                  aria-pressed={selection === t.id}
                  onClick={() => choose(t.id, edits)}
                >
                  <span className="rv-meta">
                    {edits ? (
                      <><span className={'rv-priority rv-level-' + t.id}>{t.priority}</span>
                        <small>{t.id === 1 ? '2 comments' : '1 comment'}</small></>
                    ) : (
                      <><span className={'rv-face rv-face-' + t.id}>{t.initials}</span>
                        {t.name}<small>{t.time}</small></>
                    )}
                    <span className="rv-num">#{t.id}</span>
                  </span>
                  <span className="rv-body">
                    {edits ? t.edit : t.comment}
                    {!edits && paired && t.id === firstId && <span className="rv-reply"><strong>{reply.shortName}</strong> {reply.text}</span>}
                  </span>
                </button>
              ))}
            </div>
            {!minimal && <button
              type="button"
              className="rv-action"
              tabIndex={interactive ? 0 : -1}
              disabled={!interactive}
              onClick={() => choose(selection, !edits)}
            >
              {edits ? <><ArrowLeft size={16} />{ui.backToFeedback}</> : stage === 'merge' ?
                <><Merge size={16} />{ui.merging}</> :
                <><ListFilter size={16} />{ui.prioritize}</>}
            </button>}
          </div>
        </div>
      </div>

      {!minimal && <div className="rv-footer" aria-live="polite">
        <span className="rv-footer__state">
          <i className={interactive ? 'rv-dot rv-dot--live' : 'rv-dot rv-dot--play'} aria-hidden="true" />
          {interactive ? ui.interactiveNote : ui.playingNote}
        </span>
        {interactive && <span className="rv-footer__meta">{threads.length} pins · {threads.length + 1} notes</span>}
      </div>}
    </div>
  )
}
