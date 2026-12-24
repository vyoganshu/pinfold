import {useId, useState, type ReactNode} from 'react'
import {ArrowUp, Plus} from 'lucide-react'
import type {LinkItem} from '../ui'
import './end.css'

export type FAQProps = {
  id?:string
  title:string
  subheading?:ReactNode
  items:readonly {q:string;a:ReactNode}[]
  variant?:'split'|'stacked'
}
export function FAQ({id='faq',title,subheading,items,variant='split'}:FAQProps) {
  const [active,setActive]=useState<number|null>(0)
  const base=useId()
  return <section className={'pf-faq shell section-space pf-faq--'+variant} id={id} aria-labelledby={base+'-h'}>
    <div className="pf-faq__lead">
      <h2 className="section-title" id={base+'-h'}>{title}</h2>
      {subheading && <p className="body-text">{subheading}</p>}
    </div>
    <div className="pf-faq__list">{items.map(({q,a},i)=>{
      const open=active===i
      const btnId=base+'-q-'+i
      const panelId=base+'-a-'+i
      return <div key={q} className="pf-question" data-open={open}>
        <h3><button id={btnId} type="button" aria-expanded={open} aria-controls={panelId}
          onClick={()=>setActive(open?null:i)}>
          <span>{q}</span>
          <span className="pf-question__icon" aria-hidden="true"><Plus size={18}/></span>
        </button></h3>
        <div id={panelId} role="region" aria-labelledby={btnId} className="pf-question__panel" aria-hidden={!open}>
          <div><div className="body-text">{a}</div></div>
        </div>
      </div>
    })}</div>
  </section>
}

export type FooterGroup = { heading:string; links:readonly LinkItem[] }
export type FooterProps = {
  id?:string
  variant?:'editorial'|'landscape'|'simple'
  brand:ReactNode
  tagline?:ReactNode
  links?:readonly LinkItem[]
  groups?:readonly FooterGroup[]
  meta?:ReactNode
  topHref?:string
  topLabel?:string
  art?:ReactNode
  children?:ReactNode
}
export function Footer({
  id,
  variant='landscape',
  brand,
  tagline,
  links=[],
  groups,
  meta,
  topHref='#top',
  topLabel='Back to top',
  art,
  children,
}:FooterProps) {
  const showArt=variant==='landscape' || variant==='editorial'
  return <footer id={id} className={'pf-footer pf-footer--'+variant}>
    {children && <div className="pf-closing">
      {showArt && art}
      <div className="pf-closing__inner">{children}</div>
    </div>}
    {variant==='editorial' && groups?.length ? (
      <div className="shell pf-footer__body">
        <div className="pf-footer__grid">
          <div className="pf-footer__brand">
            {brand}
            {tagline && <p>{tagline}</p>}
          </div>
          {groups.map(group=>(
            <div key={group.heading} className="pf-footer__col">
              <h3>{group.heading}</h3>
              <nav aria-label={group.heading}>
                {group.links.map(l=><a key={l.href+l.label} href={l.href}>{l.label}</a>)}
              </nav>
            </div>
          ))}
        </div>
        <div className="pf-footer__bar">
          <span>{meta ?? 'All rights reserved.'}</span>
          <a className="pf-top-btn" href={topHref} aria-label={topLabel}><ArrowUp size={18}/> {topLabel}</a>
        </div>
      </div>
    ) : (
      <div className="shell pf-bottom">{brand}
        <nav aria-label="Footer">{links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</nav>
        <a href={topHref} aria-label={topLabel}><ArrowUp size={20}/></a>
      </div>
    )}
  </footer>
}
