// Made-up projects. Replace them with real ones when they are ready.

export interface Project {
  name: string
  summary: string
  tech: string[]
  price: number
  cover: 'plum' | 'rust' | 'teal'
}

export const projects: Project[] = [
  { name: 'Chat Desk', summary: 'A team chat assistant with an admin page to switch models.', tech: ['Vue', 'Workers AI'], price: 79, cover: 'plum' },
  { name: 'Paper Answers', summary: 'Ask questions about your documents and see where each answer came from.', tech: ['Search', 'PDF'], price: 59, cover: 'rust' },
  { name: 'Inbox Sorter', summary: 'Sorts incoming messages and drafts a first reply for you to check.', tech: ['Email', 'Automation'], price: 39, cover: 'teal' },
  { name: 'Meeting Notes', summary: 'Turns a recording into a short summary and a list of tasks.', tech: ['Audio', 'Summaries'], price: 49, cover: 'teal' },
  { name: 'Shop Helper', summary: 'Answers customer questions from your product list.', tech: ['Chat', 'Catalog'], price: 69, cover: 'plum' },
  { name: 'Photo Tagger', summary: 'Names and tags a folder of photos so you can find them again.', tech: ['Images', 'Batch'], price: 29, cover: 'rust' },
]
