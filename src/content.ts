import type { Plan } from './sections/Pricing'
import type { FooterGroup } from './sections/End'

// Fictional sample content. Replace the email and product claims before publishing.
export const site = {
  name: 'Pinfold',
  email: 'hello@pinfold.example',
  tagline: 'Pinned design feedback, grouped comments, and prioritized edits in one calm workspace.',
  links: [
    {href:'#workflow',label:'How it works'},
    {href:'#features',label:'Features'},
    {href:'#integrations',label:'Integrations'},
    {href:'#pricing',label:'Pricing'},
  ],
  headline: ['Every comment,','in its place.'],
  description: ['Pin client feedback directly to your designs.','Turn scattered notes into a prioritized edit list.'],
}
export const featuresIntro = {
  eyebrow: 'Features',
  title: 'Keep every review on track.',
  subheading: 'Scroll to watch each workflow play out, or drag, click, and open the cards yourself.',
}
export const footerGroups: readonly FooterGroup[] = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '#workflow' },
      { label: 'Features', href: '#features' },
      { label: 'Integrations', href: '#integrations' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Customer stories', href: '#customers' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Try a review', href: '#top' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Contact us', href: 'mailto:hello@pinfold.example?subject=Choosing%20a%20Pinfold%20plan' },
      { label: 'Studio plans', href: '#pricing' },
    ],
  },
]
export const plans: Plan[] = [
  {name:'Solo', description:'For independent designers.', monthly:12, yearly:120,
    features:['1 designer · 5 active projects','Unlimited client reviewers','Pinned feedback and edit lists']},
  {name:'Studio', description:'For teams reviewing work together.', monthly:36, yearly:360,
    features:['5 designers · Unlimited projects','All Solo features','Shared assignments and integrations'],highlight:true}
]
export const questions = [
  {q:'Do clients need a Pinfold account?',a:'No. Send a private review link and your client can add their name, click the design and leave a comment in their browser.'},
  {q:'What happens when I upload a revision?',a:'Pinfold keeps earlier versions and their comments together. Switch versions to compare the design with the feedback that prompted the change.'},
  {q:'Can I change the suggested priorities?',a:'Yes. You can reorder the edit list, separate grouped notes and change an owner before sharing the list with your team.'},
  {q:'Does every reviewer count as a paid seat?',a:'Only teammates who create and manage projects use seats. Both plans include unlimited client reviewers.'},
  {q:'Can I switch plans later?',a:'You can move to Studio when you need more projects or teammates. To return to Solo, archive extra projects and keep one active designer.'}
]
