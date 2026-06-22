# DevDocs Portal

A premium, modern developer documentation portal built with Next.js 14, Tailwind CSS, and MDX.

## Features

- Dark theme (default) with light mode toggle
- Responsive layout with sidebar, main content, and table of contents
- Sticky header with search (⌘K)
- Syntax-highlighted code blocks with copy button
- Mermaid diagram support
- Local full-text search
- Static generation for fast page loads
- Mobile-responsive hamburger menu

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Content**: MDX with gray-matter + next-mdx-remote
- **Syntax Highlighting**: Shiki
- **Diagrams**: Mermaid.js
- **Animations**: CSS transitions + Framer Motion ready

## Project Structure

```
content/docs/     # MDX documentation files
src/app/          # Next.js pages and API routes
src/components/   # React components
src/lib/          # Utilities and config
```

## Adding Documentation

Create `.mdx` files in `content/docs/` with frontmatter:

```yaml
---
title: Page Title
description: Page description for SEO
category: Category Name
order: 1
---
```

Update navigation in `src/lib/config.ts`.

## License

MIT
