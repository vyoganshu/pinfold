import { useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'
import './testimonials.css'

export type Testimonial = {
  name: string
  role: string
  quote: string
  avatar?: ReactNode
}

export type TestimonialsProps = {
  variant?: 'default' | 'compact'
  id?: string
  label?: string
  featured?: Testimonial
  items?: Testimonial[]
  showControls?: boolean
}

// Fictional sample reviews. Replace with approved customer quotes before launch.
export const defaultFeatured: Testimonial = {
  quote: 'For once, ‘move this left’ came with a pin.',
  name: 'Mara Ortiz',
  role: 'Design director, Fieldwork',
}

export const defaultTestimonials: Testimonial[] = [
  {
    name: 'Jon Bell', role: 'Product designer, Forma',
    quote: 'I used to spend Monday mornings turning emails into tickets. Now I open the board and start designing.',
  },
  {
    name: 'Priya Sen', role: 'Founder, Kite House',
    quote: 'My client opened the link on her phone and marked the exact photo she wanted swapped. Done in a minute.',
  },
  {
    name: 'Rui Wells', role: 'Developer, Slope',
    quote: 'I can see the button they mean, the screen size and who asked. That saves a surprising number of calls.',
  },
  {
    name: 'Liv Anders', role: 'Producer, One North',
    quote: 'Three people asked for the same change in three different places. It showed up as one task on my list.',
  },
  {
    name: 'Theo Cole', role: 'Creative lead, Parcel',
    quote: 'Our handoff is just a link now. The team gets the decisions and the design in the same place.',
  },
]

const portraits = [
  ['#FFDCAC', '#D88455', '#39241E', '#334FCC'],
  ['#BCCBFF', '#F4BE8F', '#7B3824', '#273444'],
  ['#ABDCC9', '#AD6540', '#301F23', '#FFF1CD'],
  ['#FFD4C1', '#874733', '#232229', '#227265'],
  ['#E7D8FF', '#FAC9A7', '#D77731', '#712E25'],
  ['#F6DBA8', '#CA8458', '#292523', '#354779'],
]

function Author({ person, index }: { person: Testimonial; index: number }) {
  const [back, skin, hair, shirt] = portraits[index % portraits.length]
  return (
    <figcaption className="pf-author">
      <span className="pf-author__portrait" aria-hidden="true">
        {person.avatar ?? (
          <svg viewBox="0 0 60 60">
            <path fill={back} d="M0 0h60v60H0z"/>
            <rect x="12" y="8" width="36" height={index % 2 ? 24 : 44} rx="16" fill={hair}/>
            <path fill={shirt} d="M4 62Q9 43 30 43t26 19Z"/>
            <path fill={skin} d="M24 36h12v10q-6 7-12 0Z"/>
            <circle fill={skin} cx="30" cy="28" r="15"/>
            <path fill={hair} d={index % 3 === 0 ? 'M14 27Q13 5 34 10q14 4 12 17L34 16Q30 23 14 27' : 'M12 26Q9 9 21 9q6-7 15-2 16 0 11 20l-6-9q-16 5-24 0Z'}/>
            <g fill="#201B1B"><circle cx="24" cy="29" r="1.4"/><circle cx="36" cy="29" r="1.4"/></g>
            <path stroke="#321E1D" strokeWidth="1.5" strokeLinecap="round" fill="none" d="M27 35q3 3 6 0"/>
            {index % 3 === 1 && <g fill="none" stroke="#291F1B" strokeWidth="1.5">
              <circle cx="24" cy="29" r="5"/><circle cx="36" cy="29" r="5"/><path d="M29 29h2"/>
            </g>}
          </svg>
        )}
      </span>
      <span><strong>{person.name}</strong>{person.role}</span>
    </figcaption>
  )
}

export function Testimonials({
  variant = 'default',
  id = 'customers',
  label = 'Customer stories',
  featured = defaultFeatured,
  items = defaultTestimonials,
  showControls = false,
}: TestimonialsProps) {
  const [paused, setPaused] = useState(false)
  return (
    <section id={id} className={`pf-quotes section-space pf-quotes--${variant}`} aria-label={label}>
      <figure className="shell pf-quotes__feature">
        <blockquote className="section-title">“{featured.quote}”</blockquote>
        <Author person={featured} index={0}/>
      </figure>
      {items.length > 0 && (
        <div className="pf-quotes__reel">
          <div className="pf-quotes__window" tabIndex={0} role="region" aria-label="More customer stories">
            <div className="pf-quotes__track" style={{ animationPlayState: paused ? 'paused' : undefined }}>
              {[0, 1].map(copy => (
                <div key={copy} className="pf-quotes__group" aria-hidden={copy === 1}>
                  {items.map((person, i) => (
                    <figure className="pf-quotes__card" key={person.name}>
                      <blockquote>“{person.quote}”</blockquote>
                      <Author person={person} index={i+1}/>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
          {showControls && (
            <button type="button" onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play customer stories' : 'Pause customer stories'}>
              {paused ? <Play size={15}/> : <Pause size={15}/>}
            </button>
          )}
        </div>
      )}
    </section>
  )
}
