// All text of the page, except the projects, is here.

export const brand = {
  name: 'AI Shelf',
  tagline: 'AI projects you can own',
  description: 'A shelf of AI projects: chat apps, assistants and tools.',
}

export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'How it works', href: '/#how' },
  { label: 'FAQ', href: '/#faq' },
]

export const announcement = { text: 'New projects are on the way', href: '/#projects' }

export const hero = {
  label: 'Built one at a time',
  before: 'AI projects you can ',
  highlight: 'make your own',
  text: 'Chat apps, assistants and small tools, starting with a private chat assistant for teams. The other projects are examples for now.',
  button: 'See the team chat assistant',
  href: '/team-chat-assistant',
  notes: [
    { label: 'On the shelf', value: '6', caption: '1 real, 5 examples' },
    { label: 'Inside', value: 'AI', caption: 'in every one' },
    { label: 'Buying', value: 'Soon', caption: 'not open yet' },
  ],
}

export const ticker = ['Chat apps', 'Assistants', 'Document search', 'Automation', 'Voice tools', 'Image tools']

export const projectsSection = {
  label: 'The projects',
  title: 'Find one that fits your work',
  note: 'One project is real. The others are examples while the real list is being prepared.',
  realTag: 'Real project',
  exampleTag: 'Example',
  more: 'Read about it',
  priceNote: 'example price, one time',
  button: 'Coming soon',
}

export const steps = {
  title: 'How it will work',
  text: 'Buying is not open yet. This is the plan.',
  items: [
    { title: 'Pick a project', text: 'Read what it does, what it is built with and what it needs to run.' },
    { title: 'Buy it once', text: 'Pay one time for the project you want. Checkout is not built yet.' },
    { title: 'Make it yours', text: 'Set it up, change the name and the look, and fit it to your work.' },
  ],
}

export const faq = {
  title: 'Questions',
  items: [
    { question: 'Can I buy a project today?', answer: 'Not yet. This page shows what is coming. Checkout will be added later.' },
    { question: 'Are these real projects?', answer: 'The team chat assistant is real. The other cards are examples for now.' },
    { question: 'Do I need an account?', answer: 'No. There is no sign in on this site.' },
  ],
}

export const footer = { text: 'AI projects, built one at a time.' }

export const notFound = {
  title: 'Page not found',
  text: 'There is nothing at this address.',
  link: 'Go to the home page',
}

// Claims checked against the chatbot-ai repository. Claim only what works.
export const assistant = {
  seoTitle: 'Team Chat Assistant',
  description: 'One shared AI chat for a small team, running in the team’s own Cloudflare account.',
  label: 'Real project',
  title: 'Team Chat Assistant',
  intro: 'One shared AI chat for a small team, without running a server.',
  problem: {
    title: 'The problem',
    text: 'People in your team already use AI chat, each on their own account. Nobody can see the total cost, set limits, or say where the chats are kept.',
  },
  audience: {
    title: 'Who it is for',
    text: 'Small teams that want one shared AI chat without running a server.',
  },
  features: {
    title: 'What you get',
    items: [
      'Chats stay in your team’s own Cloudflare account',
      'Daily limits for messages, tokens and cost',
      'One place to change the model for everybody',
      'Four admin roles: Owner, Admin, Support, Viewer',
      'Sign in with Google or GitHub',
    ],
  },
  needs: {
    title: 'What it needs to run',
    items: [
      'A Cloudflare account. Everything runs there, so there is no server to rent.',
      'A Google or GitHub sign-in app, for your team’s logins',
      'An AI Gateway in the same account, for the models',
      'A Cloudflare Access application, which guards the chat site',
      'A paid Cloudflare plan only if the free plan’s daily limits or its choice of models are not enough',
    ],
    costs: 'You pay Cloudflare directly for hosting and model use. See its pricing:',
    links: [
      { label: 'Workers pricing', href: 'https://developers.cloudflare.com/workers/platform/pricing/' },
      { label: 'Workers AI pricing', href: 'https://developers.cloudflare.com/workers-ai/platform/pricing/' },
    ],
  },
}

const address = 'ai.mailuan@gmail.com'
const subject = 'Question about the team chat assistant'
const body = ['Team size:', 'What we want to use it for:', 'Do we have a Cloudflare account:'].join('\r\n\r\n')

export const contact = {
  label: 'Ask about this project',
  href: `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  address,
  next: 'Your message goes to my inbox, and I reply by email.',
  orWrite: 'Or write to',
}
