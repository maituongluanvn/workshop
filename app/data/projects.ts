// A project with a page is real. The others are made up, until real ones replace them.

export interface Project {
  name: string
  summary: string
  tech: string[]
  price?: number
  href?: string
  cover: 'plum' | 'rust' | 'teal'
}

export const projects: Project[] = [
  { name: 'Team Chat Assistant', summary: 'One shared AI chat for a small team, in your own Cloudflare account.', tech: ['Vue', 'Workers AI'], href: '/team-chat-assistant', cover: 'plum' },
  { name: 'Paper Answers', summary: 'Ask questions about your documents and see where each answer came from.', tech: ['Search', 'PDF'], price: 59, cover: 'rust' },
  { name: 'Inbox Sorter', summary: 'Sorts incoming messages and drafts a first reply for you to check.', tech: ['Email', 'Automation'], price: 39, cover: 'teal' },
  { name: 'Meeting Notes', summary: 'Turns a recording into a short summary and a list of tasks.', tech: ['Audio', 'Summaries'], price: 49, cover: 'teal' },
  { name: 'Shop Helper', summary: 'Answers customer questions from your product list.', tech: ['Chat', 'Catalog'], price: 69, cover: 'plum' },
  { name: 'Photo Tagger', summary: 'Names and tags a folder of photos so you can find them again.', tech: ['Images', 'Batch'], price: 29, cover: 'rust' },
]
