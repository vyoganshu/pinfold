# Pinfold

[**Live demo ↗**](https://vyoganshu.github.io/pinfold/) · [![MIT license](https://img.shields.io/badge/license-MIT-304FE3)](LICENSE)

[![Pinfold landing page and interactive design review demo](https://vyoganshu.github.io/pinfold/preview.png)](https://vyoganshu.github.io/pinfold/)

**Download a section** · [Hero and review demo](https://vyoganshu.github.io/pinfold/sections/hero.zip) · [Features](https://vyoganshu.github.io/pinfold/sections/features.zip) · [Pricing](https://vyoganshu.github.io/pinfold/sections/pricing.zip) · [Setup](SECTIONS.md)


A free React + TypeScript landing page built with Vite, Tailwind CSS, Framer Motion and a local shadcn/ui button. Use the whole page or import individual sections.

Pinfold is a fictional design feedback product. Everything runs in the browser. The trial lets someone place a pin, add a comment and edit it. Closing the dialog clears the note.

## Run

Use Node 22.12+ or Node 24 and npm. From this folder run the following.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:7855/. Run `npm run build` for TypeScript checks and a static build in dist. Run `npm run preview` for port 7856. Run `npm run standalone` to make a single local preview in dist/Pinfold.html.

## Reuse a section

The public exports live in src/library.ts. Import src/global.css once. Each section imports its own stylesheet. This example uses just the hero and review.

```tsx
import './global.css'
import { Button, Hero, Landscape, Review } from './library'

export function Example({ onStart }: { onStart: () => void }) {
  return (
    <Hero variant="flat" title="See the markups" description="Review the latest design."
      art={<Landscape />} actions={<Button onClick={onStart}>Start review</Button>}>
      <Review variant="static" project={{ name: 'Studio', page: 'Home', version: 'v2' }} />
    </Hero>
  )
}
```

| Import | Variants and inputs |
| --- | --- |
| Header | transparent or solid, optional sticky frosted scroll state, brand, links, action, optional scrolledAction |
| Hero | perspective or flat, optional `id`, `stickyOffset`, tilt in degrees, art, header, title, description, actions, children |
| Review | animated or static, light or midnight theme, optional `minimal` toolbar, configurable `project` (including `imageUrl`, `headline`, `menuItems`, `ctaLabel`, `status`, `viewport`, `zoom`), `threads`, `reply`, `labels` |
| Walkthrough | default or compact, optional `id`, layout (`row` or `accordion`), optional eyebrow/subheading, playback (`scroll` or `interactive`), items with replaceable Scene components |
| Features | default or compact, optional `id`, layout (`spotlight` or `grid`), eyebrow, title, subheading, playback (`scroll` or `interactive`), items with Preview receiving active state; exports `*Preview` widgets and default data |
| Testimonials | default or compact, optional `id`, `label`, featured quote, items, optional avatar nodes, optional `showControls` |
| Integrations | default or compact, optional `id`, scroll-synced active tool highlight, items with mark, name, description |
| Pricing | brand, paired, separate or horizon. The `defaultBilling` prop accepts yearly (default) or monthly. Optional `id`, `currency`, `locale`, `billingLabels`, `periodLabels`, `ctaLabel`, plans, onChoose, optional assistance slot |
| FAQ | split or stacked, optional `id`, optional subheading, questions and answers |
| Footer | editorial, landscape or simple, optional `id`, `topHref`, `topLabel`, art, tagline, links or grouped links, meta, children |
| Landscape | hero or closing, optional real photo `src`/`alt`/`position` or procedural twilight canvas fallback |
| Trial | modal review demo with configurable `imageUrl`, `defaultPoint`, prompts, button labels, and `resetNote` |

## Customize

1. Edit src/content.ts for navigation, headlines, contact address, plans and FAQ. Edit src/App.tsx for section order and actions. The default plan buttons both open the local demo.
2. Use src/global.css for color and font tokens. Keep the four landscape colors as six-digit hex. The demo uses hero-twilight.jpg and footer-twilight.jpg. Omit the Landscape src prop for generated mountains that follow those values.
3. Swap public/sola.jpg or the --hotel token. The bundled hotel image is generated. Change project details in Review and the matching demo text in Walkthrough and Features. The review timing is the sequence array in Review.tsx.
4. Replace sample quotes, integrations, feature claims and pricing before publishing. The .example contact address is intentionally a placeholder. Connect actual sign-up, billing and contact destinations for a live product. No analytics, persistence, payments, or live integrations are included.
5. The stylesheet includes Tailwind preflight and page-wide defaults. When copying sections into another app, merge the tokens and shared styles with your theme.

## Smoke test

Check a phone and a desktop. Scroll in both directions, click a pin, post a sample note and close it. Try all walkthrough rows and feature cards. Select integrations, toggle billing, open FAQ answers and navigate via keyboard. Test reduced motion with the OS preference enabled.

## Licensing

Original code is available under the [MIT license](LICENSE). Retain the license notice when redistributing it. Keep the [Geist font notice](public/OFL.txt), [shadcn notice](shadcn-LICENSE.txt) and dependency notices. The demo images are provided separately from the code license. Replace them with your own imagery for a new brand. Integration names and marks belong to their respective owners. The sample testimonials are fictional.
