# UI Blocks: Free Copy-Paste React + Tailwind CSS Blocks for Heroes, Pricing, Dashboards and Forms

**UI Blocks** is a free, MIT-licensed collection of **copy-paste React + Tailwind CSS v4 blocks**: landing page heroes, pricing tables, dashboard layouts, KPI cards, charts, data tables, sign-in and sign-up forms, settings panels, FAQs and footers. It follows the "open code" idea: you copy a file into your project and own it. No package to install, no runtime dependency besides React. Each block is a single TypeScript file, accessible by default, dark-mode ready, and works in Next.js, Vite, Remix/React Router, Astro or any React 19 app.

> Last reviewed: December 2026 (React 19.3, Tailwind CSS 4.3). Every block is rendered in the test suite, and every class name is checked against the real Tailwind v4 compiler.

## Table of Contents

- [Live preview](#live-preview)
- [Why copy-paste blocks?](#why-copy-paste-blocks)
- [Requirements](#requirements)
- [Quick start in Next.js](#quick-start-in-nextjs)
- [Quick start in Vite](#quick-start-in-vite)
- [Block catalog](#block-catalog)
- [Usage examples](#usage-examples)
- [Composing a full page](#composing-a-full-page)
- [Theming and customization](#theming-and-customization)
- [Dark mode](#dark-mode)
- [Accessibility](#accessibility)
- [Server and Client Components](#server-and-client-components)
- [React UI libraries compared](#react-ui-libraries-compared)
- [Best picks by use case](#best-picks-by-use-case)
- [Project structure](#project-structure)
- [Development and tests](#development-and-tests)
- [FAQ](#faq)
- [Where to go next](#where-to-go-next)
- [Contributing](#contributing)
- [More free resources](#more-free-resources)

---

## Live preview

Open `index.html` (after `npm run build`), or the GitHub Pages site for this repository: <https://ralpberry-labs.github.io/ui-blocks/>.

Each block has a **Preview / Code** toggle, a **Copy code** button and a dark-mode switch.

## Why copy-paste blocks?

| Approach | You get | Trade-off |
| --- | --- | --- |
| npm component library (MUI, Mantine, Chakra) | Many components, one dependency, upgrades via `npm update` | Styling through the library's API; harder to change internals |
| Headless primitives (Radix, Base UI, React Aria, Headless UI) | Behavior and accessibility, you add the styles | You still design every component |
| Open-code components (copied into your repo) | Source files in your repo, styled with Tailwind | You maintain the copies |
| **Blocks (this repo)** | Whole sections (hero, pricing, dashboard) ready to paste | Opinionated layout you adapt; combine with a component set for buttons, dialogs, menus |

Blocks are about **speed to a first good-looking page**. Paste a pricing section, change the copy and plans, ship. When you need richer primitives (comboboxes, date pickers, menus), add a headless library alongside.

## Requirements

| Need | Version | Why |
| --- | --- | --- |
| React | 19.x (most blocks also work on 18.3) | `contact-form` uses `useActionState`, added in React 19 |
| Tailwind CSS | v4.x | Uses v4 utilities such as `bg-linear-to-br`, `bg-radial`, `shadow-xs`, `outline-hidden` |
| TypeScript | Optional | Blocks are `.tsx`; rename to `.jsx` and delete the types if you use JavaScript |

No other runtime dependencies: no icon package, no `clsx`, no chart library. Icons are inline SVG and the chart is plain SVG.

## Quick start in Next.js

```bash
npx create-next-app@latest my-app   # Tailwind CSS is offered during setup
cd my-app
```

Copy a block, for example `blocks/pricing/pricing-tiers.tsx`, to `components/blocks/pricing-tiers.tsx`, then use it in a page:

```tsx
// app/pricing/page.tsx
import PricingTiers from '@/components/blocks/pricing-tiers'

export default function PricingPage() {
  return <PricingTiers />
}
```

Interactive blocks start with `'use client'`, so they can be imported directly from Server Components. Static blocks (no directive) render on the server and ship no JavaScript.

## Quick start in Vite

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

```css
/* src/index.css */
@import "tailwindcss";
```

```tsx
// src/App.tsx
import HeroCentered from './blocks/hero-centered'
import FeatureGrid from './blocks/feature-grid'

export default function App() {
  return (
    <>
      <HeroCentered />
      <FeatureGrid />
    </>
  )
}
```

The `'use client'` line at the top of some blocks is harmless outside Next.js; bundlers ignore it.

---

## Block catalog

### Heroes

| Block | File | Client JS | Highlights |
| --- | --- | --- | --- |
| Centered hero | [`blocks/heroes/hero-centered.tsx`](blocks/heroes/hero-centered.tsx) | No | Badge, balanced headline, two CTAs |
| Hero with screenshot | [`blocks/heroes/hero-screenshot.tsx`](blocks/heroes/hero-screenshot.tsx) | No | Checklist, browser-frame screenshot, `imageSrc` prop |
| Waitlist hero | [`blocks/heroes/hero-waitlist.tsx`](blocks/heroes/hero-waitlist.tsx) | Yes | Email validation, loading, success and error states, `onJoin` callback |

### Pricing

| Block | File | Client JS | Highlights |
| --- | --- | --- | --- |
| Pricing tiers with billing toggle | [`blocks/pricing/pricing-tiers.tsx`](blocks/pricing/pricing-tiers.tsx) | Yes | Monthly/yearly radio group, highlighted plan, custom tier, `Intl.NumberFormat` prices |
| Plan comparison table | [`blocks/pricing/pricing-comparison.tsx`](blocks/pricing/pricing-comparison.tsx) | No | Feature matrix, screen-reader text for check marks, horizontal scroll on mobile |

### Dashboard

| Block | File | Client JS | Highlights |
| --- | --- | --- | --- |
| Dashboard layout | [`blocks/dashboard/dashboard-shell.tsx`](blocks/dashboard/dashboard-shell.tsx) | Yes | Sidebar, top bar, mobile menu with `aria-expanded`, slot for content |
| KPI stats row | [`blocks/dashboard/stats-row.tsx`](blocks/dashboard/stats-row.tsx) | No | Four metric cards, up/down colors with screen-reader wording |
| Bar chart card | [`blocks/dashboard/bar-chart.tsx`](blocks/dashboard/bar-chart.tsx) | No | Responsive SVG, "nice" axis maximum, per-bar tooltips, custom formatter |
| Orders table | [`blocks/dashboard/orders-table.tsx`](blocks/dashboard/orders-table.tsx) | Yes | Text filter, sortable columns with `aria-sort`, status badges, empty result row |
| Empty state | [`blocks/dashboard/empty-state.tsx`](blocks/dashboard/empty-state.tsx) | No | Icon, message, action button |

### Forms

| Block | File | Client JS | Highlights |
| --- | --- | --- | --- |
| Sign-in form | [`blocks/forms/sign-in-form.tsx`](blocks/forms/sign-in-form.tsx) | Yes | Validation, `aria-invalid` + `aria-describedby`, form-level error, pending state |
| Sign-up form | [`blocks/forms/sign-up-form.tsx`](blocks/forms/sign-up-form.tsx) | Yes | Password strength meter, show/hide toggle, native `action` + `method` |
| Contact form | [`blocks/forms/contact-form.tsx`](blocks/forms/contact-form.tsx) | Yes | React 19 `useActionState`; pass a Next.js Server Action as `action` |
| Notification settings | [`blocks/forms/notification-settings.tsx`](blocks/forms/notification-settings.tsx) | Yes | `role="switch"` toggles, dirty tracking, save confirmation |

### Marketing

| Block | File | Client JS | Highlights |
| --- | --- | --- | --- |
| Feature grid | [`blocks/marketing/feature-grid.tsx`](blocks/marketing/feature-grid.tsx) | No | Six features, hairline grid, icon slot |
| Testimonials | [`blocks/marketing/testimonials.tsx`](blocks/marketing/testimonials.tsx) | No | Three quote cards, initials avatars (placeholder text you replace) |
| FAQ accordion | [`blocks/marketing/faq-accordion.tsx`](blocks/marketing/faq-accordion.tsx) | Yes | WAI-ARIA accordion pattern, single or multiple open |
| Call to action | [`blocks/marketing/cta-section.tsx`](blocks/marketing/cta-section.tsx) | No | Contrasting panel with radial glow |
| Site footer | [`blocks/marketing/site-footer.tsx`](blocks/marketing/site-footer.tsx) | No | Four link columns, labelled navs, copyright year |

---

## Usage examples

Every block works with zero props (it renders realistic sample content) and accepts props to replace that content.

### Waitlist hero with a real endpoint

```tsx
'use client'
import HeroWaitlist from '@/components/blocks/hero-waitlist'

export default function Waitlist() {
  return (
    <HeroWaitlist
      title="Join the beta"
      onJoin={async (email) => {
        const res = await fetch('/api/waitlist', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        })
        if (!res.ok) throw new Error('Request failed') // shows the error message state
      }}
    />
  )
}
```

### Pricing with your own plans

```tsx
import PricingTiers, { type Plan } from '@/components/blocks/pricing-tiers'

const plans: Plan[] = [
  { name: 'Solo', description: 'One person, unlimited projects.', monthly: 9, yearly: 7, features: ['Unlimited projects', 'Exports'], cta: 'Start trial' },
  { name: 'Team', description: 'Up to 25 people.', monthly: 29, yearly: 24, features: ['Everything in Solo', 'Shared workspaces', 'Roles'], cta: 'Start trial', highlighted: true },
  { name: 'Enterprise', description: 'Security and scale.', monthly: null, yearly: null, features: ['SSO', 'Audit log', 'SLA'], cta: 'Contact us' },
]

export default function Pricing() {
  return <PricingTiers plans={plans} />
}
```

`monthly`/`yearly` are numbers (price per month) or `null` for "Custom". Prices are formatted with `Intl.NumberFormat`; change the currency in `formatPrice`.

### Chart with your data and formatter

```tsx
import BarChart from '@/components/blocks/bar-chart'

<BarChart
  title="Signups per week"
  data={[
    { label: 'W1', value: 120 },
    { label: 'W2', value: 180 },
    { label: 'W3', value: 140 },
  ]}
  format={(v) => v.toLocaleString()}
/>
```

The axis maximum is rounded up to a readable number (`niceMax(7300) === 10000`). For zooming, brushing or many series, use a charting library (see [Where to go next](#where-to-go-next)).

### Orders table from a Server Component

```tsx
// app/orders/page.tsx (Server Component)
import OrdersTable, { type Order } from '@/components/blocks/orders-table'

export default async function OrdersPage() {
  const orders: Order[] = await getRecentOrders() // your data access function
  return <OrdersTable orders={orders} />
}
```

Filtering and sorting happen in the browser, which suits up to a few hundred rows. For large datasets, move filtering and pagination to the server (search params) or use TanStack Table.

### Contact form with a Next.js Server Action

```ts
// app/contact/actions.ts
'use server'
import type { ContactState } from '@/components/blocks/contact-form'

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const email = String(formData.get('email') ?? '')
  const message = String(formData.get('message') ?? '').trim()
  if (!email.includes('@') || message.length < 10) {
    return { ok: false, message: 'Please add a valid email and a message of at least 10 characters.' }
  }
  await saveMessage({ email, message }) // your storage or email provider
  return { ok: true, message: 'Thanks! We will reply soon.' }
}
```

```tsx
// app/contact/page.tsx
import ContactForm from '@/components/blocks/contact-form'
import { sendContact } from './actions'

export default function ContactPage() {
  return <ContactForm action={sendContact} />
}
```

Because the form uses a real `action`, it submits even before JavaScript loads (progressive enhancement). Validate and rate-limit on the server: a Server Action is a public endpoint.

### Sign-in form wired to your auth

```tsx
'use client'
import SignInForm from '@/components/blocks/sign-in-form'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()
  return (
    <SignInForm
      onSubmit={async ({ email, password, remember }) => {
        const res = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, remember }),
        })
        if (!res.ok) throw new Error('Wrong email or password.') // shown above the form
        router.push('/dashboard')
      }}
    />
  )
}
```

Never log or store the password on the client; send it over HTTPS to your server or auth provider and let it set an `HttpOnly` session cookie.

---

## Composing a full page

A landing page in eight lines:

```tsx
import HeroCentered from '@/components/blocks/hero-centered'
import FeatureGrid from '@/components/blocks/feature-grid'
import Testimonials from '@/components/blocks/testimonials'
import PricingTiers from '@/components/blocks/pricing-tiers'
import FaqAccordion from '@/components/blocks/faq-accordion'
import CtaSection from '@/components/blocks/cta-section'
import SiteFooter from '@/components/blocks/site-footer'

export default function Home() {
  return (
    <>
      <HeroCentered />
      <FeatureGrid />
      <Testimonials />
      <PricingTiers />
      <FaqAccordion />
      <CtaSection />
      <SiteFooter />
    </>
  )
}
```

A dashboard page:

```tsx
import DashboardShell from '@/components/blocks/dashboard-shell'
import StatsRow from '@/components/blocks/stats-row'
import BarChart from '@/components/blocks/bar-chart'
import OrdersTable from '@/components/blocks/orders-table'

export default function Dashboard() {
  return (
    <DashboardShell title="Overview">
      <StatsRow />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2"><BarChart /></div>
        <StatsRow stats={[{ label: 'Open tickets', value: '14', change: -12.5 }]} />
      </div>
      <OrdersTable />
    </DashboardShell>
  )
}
```

---

## Theming and customization

The blocks use Tailwind's **zinc** palette for neutrals, black/white for primary actions and **emerald/amber/red** for status. Three ways to make them yours, from quickest to most flexible:

1. **Find and replace palettes.** Replace `zinc-` with `slate-`, `stone-` or `neutral-` for a different gray; replace the primary `bg-zinc-900` buttons with `bg-indigo-600` and so on.
2. **Add brand tokens with `@theme`** and use them in the blocks:

   ```css
   @import "tailwindcss";

   @theme {
     --color-brand: oklch(0.55 0.2 265);
     --color-brand-foreground: oklch(0.99 0 0);
     --radius-card: 0.875rem;
   }
   ```

   Then `bg-brand text-brand-foreground` and `rounded-(--radius-card)` work anywhere.
3. **Adopt semantic tokens** (a common open-code convention): define `--background`, `--foreground`, `--primary`, `--muted` and map them in `@theme inline`, then swap `bg-white dark:bg-zinc-950` for `bg-background`. This makes theme switching a CSS-only change.

Merging class names: the blocks build class strings with template literals to stay dependency-free. If you start passing `className` overrides into blocks, add [`clsx`](https://github.com/lukeed/clsx) and [`tailwind-merge`](https://github.com/dcastil/tailwind-merge) so conflicting utilities resolve predictably.

Icons: blocks use small inline SVGs. To use an icon set instead, [Lucide](https://lucide.dev/) is a common choice in React + Tailwind projects.

## Dark mode

Every block includes `dark:` variants. Out of the box, Tailwind v4 applies them when the OS prefers dark. For a toggle, switch to a class strategy:

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

Then toggle `class="dark"` on `<html>`. In Next.js, the community package `next-themes` handles the toggle, persistence and the flash-of-wrong-theme problem.

## Accessibility

Built in:

- Labels for every input (`htmlFor` + `useId`, so ids stay unique when a block is used twice).
- Errors connected with `aria-invalid` and `aria-describedby`; status messages in `role="status"` regions.
- Sortable headers expose `aria-sort`; the FAQ follows the [WAI-ARIA accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/); toggles follow the [switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/).
- Decorative SVGs are `aria-hidden`; meaningful ones have `role="img"` and a label.
- Visible focus styles (`focus-visible:`), and buttons have explicit `type`.

The test suite renders every block and fails if an input has no label, an image has no `alt`, or a button has no `type`. Still test with a keyboard and a screen reader after customizing.

## Server and Client Components

| Block type | Directive | Where it runs | Can receive |
| --- | --- | --- | --- |
| Static (hero, features, footer, chart, stats) | none | Server or client | Any serializable props, JSX |
| Interactive (forms, toggles, table, accordion) | `'use client'` | Server-rendered, then hydrated | Serializable props and Server Actions, not plain functions from a Server Component |

So from a Server Component you can pass `orders={data}` to `OrdersTable` or `action={serverAction}` to `ContactForm`, but not `onJoin={() => ...}` to `HeroWaitlist`. Wrap those in your own small Client Component (as in the examples above).

---

## React UI libraries compared

Blocks cover page sections. For individual components you will usually pair them with one of these. All links checked December 2026.

| Library | Type | Styling | License | Good for |
| --- | --- | --- | --- | --- |
| [Base UI](https://base-ui.com/) | Headless primitives | Bring your own | MIT | Accessible behavior with full styling control (a popular modern choice) |
| [Radix Primitives](https://www.radix-ui.com/) | Headless primitives | Bring your own | MIT | Mature dialogs, menus, popovers |
| [React Aria](https://react-spectrum.adobe.com/react-aria/) | Headless hooks and components | Bring your own | Apache-2.0 | The most thorough accessibility and internationalization |
| [Headless UI](https://headlessui.com/) | Headless components | Designed for Tailwind | MIT | Small set of polished primitives from the Tailwind team |
| [Mantine](https://mantine.dev/) | Full component library | CSS modules / own system | MIT | Large app UIs with many ready components and hooks |
| [MUI](https://mui.com/) | Full component library | Emotion / own system | MIT (core) | Material Design apps; advanced data grid and pickers in MUI X (some paid) |
| [Chakra UI](https://chakra-ui.com/) | Full component library | Style props | MIT | Fast theming with a props-based API |
| [HeroUI](https://www.heroui.com/) | Full component library | Tailwind CSS | MIT | Tailwind-based components with built-in animations |
| [Ark UI](https://ark-ui.com/) | Headless components | Bring your own | MIT | Headless state machines shared across React, Vue, Solid and Svelte |
| [daisyUI](https://daisyui.com/) | Tailwind plugin (class names) | Tailwind CSS | MIT | Semantic classes like `btn` and `card`, framework-agnostic |
| [Tailwind Plus](https://tailwindcss.com/plus) | Commercial blocks and templates | Tailwind CSS | Paid | Large professionally designed catalog from the Tailwind team |

## Best picks by use case

- **Startup landing page this afternoon:** these blocks + Tailwind v4. Add Base UI or Radix only when you need dialogs or dropdowns.
- **SaaS dashboard:** Base UI or Radix for primitives, these dashboard blocks for layout, [TanStack Table](https://tanstack.com/table) for serious tables, [Recharts](https://recharts.org/) or Tremor-style chart components for charts.
- **Strict accessibility requirements (government, enterprise):** React Aria Components and an audit with real assistive technology.
- **Large internal tool with many forms and widgets:** Mantine or MUI for breadth; less custom design work.
- **No-build or multi-framework project:** daisyUI classes, or the plain-HTML sibling repo [Ralpberry-Labs/tailwind-components](https://github.com/Ralpberry-Labs/tailwind-components).

---

## Project structure

```text
.
├── blocks/
│   ├── heroes/            # hero-centered, hero-screenshot, hero-waitlist
│   ├── pricing/           # pricing-tiers, pricing-comparison
│   ├── dashboard/         # dashboard-shell, stats-row, bar-chart, orders-table, empty-state
│   ├── forms/             # sign-in, sign-up, contact, notification-settings
│   ├── marketing/         # feature-grid, testimonials, faq-accordion, cta-section, site-footer
│   └── registry.tsx       # catalog used by the preview and tests (not needed in your app)
├── preview/main.tsx       # preview app
├── scripts/build-preview.mjs
├── assets/preview.js      # built preview bundle (generated)
├── tests/blocks.test.mjs
├── index.html             # preview page
├── tsconfig.json
└── package.json
```

## Development and tests

```bash
npm install
npm run typecheck   # strict TypeScript over blocks/ and preview/
npm test            # renders every block, unit-tests helpers, validates Tailwind classes
npm run build       # bundles the preview into assets/preview.js
```

What the tests check:

- every block renders with `react-dom/server` without throwing,
- inputs have labels, images have `alt`, buttons have `type`,
- helper functions (`formatPrice`, `niceMax`, `filterAndSort`, `formatChange`, `passwordScore`, `validateSignIn`) behave as documented,
- every class in the rendered HTML is a real Tailwind v4 utility (compiled with the official `tailwindcss` package).

## FAQ

**Is this a component library I install?**
No. There is no package. You copy the files you need, and they become your code. Blocks use a neutral zinc palette so they fit next to most Tailwind-based component sets.

**Can I use the blocks in commercial projects?**
Yes. MIT license: use, modify and sell products built with them. If you redistribute this repository itself, keep the license file.

**Do I need TypeScript?**
No. Rename `.tsx` to `.jsx` and remove the type annotations (`type`, `: string`, `as const`). Or let your editor's "remove types" refactor do it.

**Does it work with React 18?**
Everything except `contact-form` (which uses React 19's `useActionState`). On React 18, replace it with a `useState` + `onSubmit` version like `sign-in-form`.

**Does it work with Tailwind v3?**
Mostly. Replace v4-only utilities: `bg-linear-to-br` -> `bg-gradient-to-br`, `shadow-xs` -> `shadow-sm`, `outline-hidden` -> `outline-none`, and `bg-radial` (no v3 equivalent; use an arbitrary `bg-[radial-gradient(...)]`).

**Why are colors hard-coded instead of CSS variables?**
So a single file works when pasted into a fresh Tailwind project with zero setup. See [Theming](#theming-and-customization) for switching to semantic tokens.

**How do I add icons?**
Swap the inline `<svg>` elements for any icon component. Keep `aria-hidden="true"` on decorative icons.

**Will there be Vue or Svelte versions?**
Not in this repo. The markup and classes port easily: copy the JSX, change `className` to `class` and the event syntax.

## Where to go next

- [Base UI](https://base-ui.com/) or [React Aria](https://react-spectrum.adobe.com/react-aria/) when you need accessible menus, dialogs and comboboxes.
- [Tailwind CSS docs: installation with Vite](https://tailwindcss.com/docs/installation/using-vite) and [theme variables](https://tailwindcss.com/docs/theme).
- [React docs: `useActionState`](https://react.dev/reference/react/useActionState) and [`useId`](https://react.dev/reference/react/useId).
- [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/) for building new interactive components correctly.
- [TanStack Table](https://tanstack.com/table) when the orders table outgrows client-side filtering.
- [Ralpberry-Labs/nextjs-best-practices](https://github.com/Ralpberry-Labs/nextjs-best-practices) for wiring these blocks into a production Next.js app.

## Contributing

PRs are welcome. Keep entries accurate and blocks self-contained: one file, React + Tailwind v4 only, sensible defaults, dark mode, labelled inputs, and `npm run typecheck && npm test` passing. Add new blocks to `blocks/registry.tsx` so they appear in the preview and tests. Please write original designs rather than copying other kits.

If this helped you, a star helps others find it.

## More free resources
Part of the [Ralpberry Labs](https://github.com/Ralpberry-Labs) open-source collection. See also [Top 100 Open Source](https://github.com/Ralpberry-Labs/top-100-oss).
