// Company-wide copy shared by several pages. Keep every statement here
// something the business can actually deliver.
import { site } from './site'

const turnaround = site.quoteTurnaround

export const commitments = [
  {
    title: 'Clear prices',
    text: 'Starting prices and package contents are published on this site. You get a written, fixed quote before any work begins.',
  },
  {
    title: 'You own everything',
    text: 'Workflows, agents, code and accounts are set up in your name. If you leave us, it all keeps running.',
  },
  {
    title: 'People stay in charge',
    text: 'You decide what runs alone and what waits for approval. Every automation can be paused.',
  },
  {
    title: 'Security from the start',
    text: 'Each automation gets only the access it needs, with keys stored safely and activity logged.',
  },
  {
    title: 'Start small',
    text: 'Begin with one workflow. Larger projects are split into milestones, so you pay as you see progress.',
  },
  {
    title: 'Honest advice',
    text: 'If a task is not worth automating, we say so. We never promise results we cannot control.',
  },
]

export const processSteps = [
  { title: 'Free audit', text: 'A 20-minute call to find the tasks that cost you the most time.' },
  { title: 'Written plan', text: `Within ${turnaround} you get the scope, timeline and a fixed price.` },
  { title: 'Build and test', text: 'We build in stages and test with real examples. You see it working before it goes live.' },
  { title: 'Launch and care', text: 'We train your team, watch the first runs and stay available for support.' },
]

export const generalFaqs = [
  {
    q: 'How much does automation cost?',
    a: 'A single workflow starts at $349, an AI chatbot at $599 and an AI agent at $1,499. A bundle of three workflows for a small team starts at $899. You get a fixed quote before we start.',
  },
  {
    q: 'What is not included in the prices?',
    a: 'Third-party costs such as automation platforms, AI usage, message fees, hosting and software licences are paid directly to the provider. Each service page lists what is and is not included.',
  },
  {
    q: 'How do payments work?',
    a: 'For most projects we take 50% upfront and 50% on completion. Larger projects are split into milestones. Monthly plans are billed at the start of each month.',
  },
  {
    q: 'How long does it take?',
    a: 'A single workflow takes 3–7 days, a chatbot 1–2 weeks and an AI agent 2–5 weeks. Company-wide projects run in stages, so the first part is useful early.',
  },
  {
    q: 'Do you work with larger companies?',
    a: 'Yes. We suggest starting with a pilot in one department, with agreed measures and your IT and security teams involved. If it works, we plan the rollout together.',
  },
  {
    q: 'Do you work across the UK?',
    a: 'Yes. We work with businesses all over the UK, during UK office hours, by video call, phone and email.',
  },
  {
    q: 'Can you sign an NDA?',
    a: 'Yes. We are happy to sign a non-disclosure agreement before you share any confidential details.',
  },
]
