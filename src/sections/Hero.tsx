import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import type { LinkItem } from '../ui'
import './hero.css'

export type HeaderProps = {
  brand: ReactNode
  links: readonly LinkItem[]
  action: ReactNode
  scrolledAction?: ReactNode
  variant?: 'transparent' | 'solid'
  sticky?: boolean
}
export function Header({brand, links, action, scrolledAction, variant='transparent', sticky=false}: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const id = useId()
  useEffect(() => {
    if (!sticky) return
    const update = () => setScrolled(window.scrollY > 48)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [sticky])
  const classes = [
    'pf-header',
    'pf-header--' + variant,
    sticky ? 'pf-header--sticky' : '',
  ].filter(Boolean).join(' ')
  return <header className={classes} data-scrolled={sticky && scrolled}
    onKeyDown={e => {if(e.key==='Escape' && open){setOpen(false);toggle.current?.focus()}}}
    onBlur={e => {if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}>
    <div className="shell pf-nav">
      {brand}
      <nav id={id} data-open={open} aria-label="Main">
        {links.map(l => <a key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</a>)}
      </nav>
      <div className="pf-nav-actions">{sticky && scrolled && scrolledAction ? scrolledAction : action}
        <button ref={toggle} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open}
          aria-controls={id} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
  </header>
}

export type HeroProps = {
  id?: string
  variant?: 'perspective' | 'flat'
  header?: ReactNode
  stickyOffset?: boolean
  art?: ReactNode
  title: ReactNode
  description: ReactNode
  actions: ReactNode
  children: ReactNode
  tilt?: number
}

export function Hero({id,header,stickyOffset=false,art,title,description,actions,children,variant='perspective',tilt=27}: HeroProps) {
  const reduce = useReducedMotion()
  // The dashboard's far edge recedes. Use scroll position directly so scrolling up exactly reverses it.
  const {scrollY} = useScroll()
  const rotateX = useTransform(scrollY, [0,390],[tilt,0])
  const scale = useTransform(scrollY, [0,390],[.855,1])
  const perspective = variant==='perspective' && !reduce
  return <section id={id} className="pf-hero" data-sticky-offset={stickyOffset || undefined}>
    <div className="pf-sky" aria-hidden>{art}</div>
    {header}
    <div className="pf-lead">
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="pf-lead-actions">{actions}</div>
    </div>
    <div className="pf-stage shell">
      <motion.div className="pf-plane" style={perspective?{rotateX,scale}:undefined}>
        {children}
      </motion.div>
    </div>
  </section>
}
