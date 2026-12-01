// Catalog of all blocks. Used by the preview page and the tests.
// You do not need this file in your app: copy individual blocks instead.
import type { ComponentType } from 'react'

import HeroCentered from './heroes/hero-centered'
import HeroScreenshot from './heroes/hero-screenshot'
import HeroWaitlist from './heroes/hero-waitlist'
import PricingTiers from './pricing/pricing-tiers'
import PricingComparison from './pricing/pricing-comparison'
import DashboardShell from './dashboard/dashboard-shell'
import StatsRow from './dashboard/stats-row'
import BarChart from './dashboard/bar-chart'
import OrdersTable from './dashboard/orders-table'
import EmptyState from './dashboard/empty-state'
import SignInForm from './forms/sign-in-form'
import SignUpForm from './forms/sign-up-form'
import ContactForm from './forms/contact-form'
import NotificationSettings from './forms/notification-settings'
import FeatureGrid from './marketing/feature-grid'
import Testimonials from './marketing/testimonials'
import FaqAccordion from './marketing/faq-accordion'
import CtaSection from './marketing/cta-section'
import SiteFooter from './marketing/site-footer'

export type BlockEntry = {
  id: string
  title: string
  category: 'Heroes' | 'Pricing' | 'Dashboard' | 'Forms' | 'Marketing'
  description: string
  file: string
  Component: ComponentType
}

function DashboardDemo() {
  return (
    <DashboardShell>
      <StatsRow />
      <BarChart />
      <OrdersTable />
    </DashboardShell>
  )
}

export const blocks: BlockEntry[] = [
  { id: 'hero-centered', title: 'Centered hero', category: 'Heroes', description: 'Badge, headline, subtext and two calls to action.', file: 'blocks/heroes/hero-centered.tsx', Component: HeroCentered },
  { id: 'hero-screenshot', title: 'Hero with screenshot', category: 'Heroes', description: 'Two columns: copy with checklist, framed product screenshot.', file: 'blocks/heroes/hero-screenshot.tsx', Component: HeroScreenshot },
  { id: 'hero-waitlist', title: 'Waitlist hero', category: 'Heroes', description: 'Email capture with validation, loading and success states.', file: 'blocks/heroes/hero-waitlist.tsx', Component: HeroWaitlist },
  { id: 'pricing-tiers', title: 'Pricing tiers with billing toggle', category: 'Pricing', description: 'Three plans, monthly/yearly switch, highlighted plan, custom tier.', file: 'blocks/pricing/pricing-tiers.tsx', Component: PricingTiers },
  { id: 'pricing-comparison', title: 'Plan comparison table', category: 'Pricing', description: 'Feature matrix with accessible check and dash cells.', file: 'blocks/pricing/pricing-comparison.tsx', Component: PricingComparison },
  { id: 'dashboard-shell', title: 'Dashboard layout', category: 'Dashboard', description: 'Sidebar, top bar, mobile menu and content area (shown with stats, chart and table).', file: 'blocks/dashboard/dashboard-shell.tsx', Component: DashboardDemo },
  { id: 'stats-row', title: 'KPI stats row', category: 'Dashboard', description: 'Four metric cards with change indicators.', file: 'blocks/dashboard/stats-row.tsx', Component: StatsRow },
  { id: 'bar-chart', title: 'Bar chart card', category: 'Dashboard', description: 'Dependency-free responsive SVG bar chart with axis and tooltips.', file: 'blocks/dashboard/bar-chart.tsx', Component: BarChart },
  { id: 'orders-table', title: 'Orders table', category: 'Dashboard', description: 'Filterable, sortable data table with status badges.', file: 'blocks/dashboard/orders-table.tsx', Component: OrdersTable },
  { id: 'empty-state', title: 'Empty state', category: 'Dashboard', description: 'Icon, message and action for empty lists.', file: 'blocks/dashboard/empty-state.tsx', Component: EmptyState },
  { id: 'sign-in-form', title: 'Sign-in form', category: 'Forms', description: 'Client-side validation, error messages and pending state.', file: 'blocks/forms/sign-in-form.tsx', Component: SignInForm },
  { id: 'sign-up-form', title: 'Sign-up form', category: 'Forms', description: 'Name, email and password with strength meter and show/hide.', file: 'blocks/forms/sign-up-form.tsx', Component: SignUpForm },
  { id: 'contact-form', title: 'Contact form (useActionState)', category: 'Forms', description: 'Works with React 19 actions and Next.js Server Actions.', file: 'blocks/forms/contact-form.tsx', Component: ContactForm },
  { id: 'notification-settings', title: 'Notification settings', category: 'Forms', description: 'Accessible switches with dirty tracking and save button.', file: 'blocks/forms/notification-settings.tsx', Component: NotificationSettings },
  { id: 'feature-grid', title: 'Feature grid', category: 'Marketing', description: 'Six features in a bordered grid with icons.', file: 'blocks/marketing/feature-grid.tsx', Component: FeatureGrid },
  { id: 'testimonials', title: 'Testimonials', category: 'Marketing', description: 'Three quote cards with initials avatars (placeholder text).', file: 'blocks/marketing/testimonials.tsx', Component: Testimonials },
  { id: 'faq-accordion', title: 'FAQ accordion', category: 'Marketing', description: 'WAI-ARIA accordion, single or multiple open panels.', file: 'blocks/marketing/faq-accordion.tsx', Component: FaqAccordion },
  { id: 'cta-section', title: 'Call to action', category: 'Marketing', description: 'Dark panel with radial glow and two buttons.', file: 'blocks/marketing/cta-section.tsx', Component: CtaSection },
  { id: 'site-footer', title: 'Site footer', category: 'Marketing', description: 'Brand, four link columns and copyright bar.', file: 'blocks/marketing/site-footer.tsx', Component: SiteFooter },
]
