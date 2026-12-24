import {useId, useState, type ReactNode} from 'react'
import {motion, useReducedMotion} from 'framer-motion'
import {ArrowUpRight, Check} from 'lucide-react'
import {Button} from '../ui'
import './pricing.css'

export type Plan = {
  name:string; description:string; monthly:number; yearly:number
  features:readonly string[]; highlight?:boolean
}
export type PricingProps = {
  id?: string
  variant?:'paired'|'separate'|'horizon'|'brand'
  eyebrow?: string
  defaultBilling?: 'monthly' | 'yearly'
  savingsLabel?: (amount:string) => string
  title:string
  plans: readonly Plan[]
  onChoose:(plan:Plan,annual:boolean)=>void
  assistance?:ReactNode
  currency?:string
  locale?:string
  billingLabels?: readonly [string, string]
  periodLabels?: readonly [string, string]
  ctaLabel?: (plan: Plan) => string
}
export function Pricing({
  id = 'pricing',
  eyebrow,
  defaultBilling = 'yearly',
  savingsLabel = amount => 'Save ' + amount,
  title,
  plans,
  onChoose,
  assistance,
  currency = 'USD',
  locale = 'en-US',
  billingLabels = ['Monthly', 'Yearly'],
  periodLabels = ['month', 'year'],
  ctaLabel = plan => 'Try ' + plan.name,
  variant = 'paired',
}: PricingProps) {
  const [annual,setAnnual]=useState(defaultBilling === 'yearly')
  const pillId=useId()
  const reduced=useReducedMotion()
  const money=new Intl.NumberFormat(locale,{style:'currency',currency,minimumFractionDigits:0})
  const horizon = variant === 'horizon'
  return <section className="pf-pricing section-space" id={id} data-style={variant}>
    <div className="shell">
      <div className="pf-plans-head">
      <div>
        {eyebrow && <p className="pf-price-tag">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
      </div>
      <div className="pf-billing" role="group" aria-label="Billing frequency">
        {billingLabels.map((text,i)=>{
          const active=annual===!!i
          return <button key={text} type="button" aria-pressed={active} onClick={()=>setAnnual(!!i)}>
            {active && (
              <motion.span
                layoutId={pillId+'-pill'}
                className="pf-billing__pill"
                aria-hidden="true"
                transition={reduced ? {duration:0} : {type:'spring',stiffness:460,damping:34}}
              />
            )}
            <span className="pf-billing__label">{text}</span>
          </button>
        })}
      </div>
      </div>
      <div className={'pf-plans pf-plans--'+variant}>
        {plans.map(plan=>{
          const monthlyTotal = plan.monthly * 12
          const saving = monthlyTotal - plan.yearly
          const featured = (horizon || variant === 'brand') && plan.highlight
          return <article key={plan.name} data-highlight={plan.highlight}>
          {horizon && <Horizon night={!!featured}/>}
          <h3>{plan.name}</h3>
          <p>{plan.description}</p>
          <div className="pf-price" aria-live="polite">
              <motion.span
                key={annual?'yearly':'monthly'}
                className="pf-price__value"
                initial={reduced?false:{opacity:0,y:6}}
                animate={{opacity:1,y:0}}
                transition={{duration:0.22,ease:[0.22,1,0.36,1]}}
              >
                {annual && saving > 0 && <s className="pf-price__original" title="12 monthly payments">
                  <span className="sr-only">12 monthly payments total </span>{money.format(monthlyTotal)}
                </s>}
                <strong>{money.format(annual?plan.yearly:plan.monthly)}</strong> / {annual?periodLabels[1]:periodLabels[0]}
              </motion.span>
            {annual && saving>0 && <span className="pf-saving">{savingsLabel(money.format(saving))}</span>}
          </div>
          <ul>{plan.features.map(s=><li key={s}><Check size={16}/>{s}</li>)}</ul>
          <Button variant={featured?'light':plan.highlight?'primary':'dark'} onClick={()=>onChoose(plan,annual)}>
            {ctaLabel(plan)} <ArrowUpRight size={17}/>
          </Button>
        </article>})}
      </div>
      {assistance}
    </div>
  </section>
}

// A small set of contour lines echoes the mountains in the hero.
function Horizon({night}:{night:boolean}) {
  return <svg className="pf-ridge" viewBox="0 0 260 172" aria-hidden="true">
    <circle cx="168" cy="55" r="24" fill={night?'#f1f5ff':'#ffa978'}/>
    {night && <path d="M108 28v8m-4-4h8m109-14v6m-3-3h6M82 62v4m-2-2h4" stroke="white"/>}
    {Array.from({length:27},(_,i)=>
      <path key={i} fill="none" stroke="currentColor" strokeWidth=".85"
        d={`M0 ${114+i*2} C72 ${134+i}, 91 ${57+i*3}, 149 ${87+i*2} S217 ${24+i*4}, 275 ${46+i*3}`}/>
    )}
  </svg>
}
