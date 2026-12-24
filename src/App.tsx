import {useState} from 'react'
import {MotionConfig} from 'framer-motion'
import {ArrowDown, ArrowUpRight} from 'lucide-react'
import './global.css'
import {Brand, Button} from './ui'
import {site, plans, questions, featuresIntro, footerGroups} from './content'
import {Header, Hero} from './sections/Hero'
import {Review} from './sections/Review'
import {Walkthrough} from './sections/Walkthrough'
import {Testimonials} from './sections/Testimonials'
import {Features} from './sections/Features'
import {Integrations} from './sections/Integrations'
import {Pricing} from './sections/Pricing'
import {FAQ, Footer} from './sections/End'
import {Landscape} from './Landscape'
import {Trial} from './Trial'

export function App() {
  const [trial,setTrial]=useState('')
  const start=()=>setTrial('Try a review')
  const brand=<Brand name={site.name}/>
  const contact='mailto:'+site.email+'?subject=Choosing%20a%20Pinfold%20plan'
  const action=<Button onClick={start} variant="light">Try it free <ArrowUpRight size={18}/></Button>
  return <MotionConfig reducedMotion="user">
    <Header sticky brand={brand} links={site.links}
      action={<Button onClick={start} variant="light" size="sm">Get started <ArrowUpRight size={17}/></Button>}/>
    <main id="top">
      <Hero variant="perspective" stickyOffset art={<Landscape variant="hero" src="./hero-twilight.jpg" position="center 52%"/>}
        title={<>{site.headline[0]}<br/>{site.headline[1]}</>}
        description={<>{site.description[0]}<br/>{site.description[1]}</>}
        actions={<>{action}<Button variant="outline" asChild><a href="#workflow">How it works <ArrowDown size={17}/></a></Button></>}>
        <Review variant="animated" theme="midnight" minimal/>
      </Hero>
      <Walkthrough variant="default" layout="row"/>
      <Features
        variant="default"
        layout="spotlight"
        playback="scroll"
        eyebrow={featuresIntro.eyebrow}
        title={featuresIntro.title}
        subheading={featuresIntro.subheading}
      />
      <Integrations variant="default"/>
      <Testimonials variant="default" showControls={false}/>
      <Pricing variant="brand" eyebrow="Pricing" title="One desk or a whole studio?" plans={plans}
        onChoose={p=>setTrial('Try '+p.name)}
        assistance={<div className="pf-help">
          <div><h3>Not sure which plan fits?</h3><p>Tell us how many people create reviews. Clients always review for free.</p></div>
          <Button asChild><a href={contact}>Talk to us <ArrowUpRight size={17}/></a></Button>
        </div>}/>
      <FAQ title="Common questions" items={questions}/>
    </main>
    <Footer
      variant="editorial"
      brand={brand}
      tagline={site.tagline}
      groups={footerGroups}
      meta="Pinfold — Fictional sample template for UI library showcase."
      art={<Landscape variant="closing" src="./footer-twilight.jpg" position="center 68%"/>}
    >
      <h2 className="section-title">Bring your next review into focus.</h2>{action}
    </Footer>
    {trial && <Trial title={trial} onClose={()=>setTrial('')}/>}
  </MotionConfig>
}
