/**
 * Example usage of Template 1: Modern Minimal
 * 
 * This is an example of how to use the minimal template.
 * In production, you would fetch the blog data from your API.
 */

import Template1Minimal from '../components/template1-minimal';

// Example blog data structure
const exampleBlog = {
  _id: 'example-1',
  title: 'Getting Started with Modern Web Development',
  slug: 'getting-started-modern-web-development',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 1: Modern Minimal design.'
          }
        ]
      }
    ]
  },
  richTextContent: {
    type: 'doc',
    content: [
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Introduction' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This template features a clean, minimal design inspired by Canva.'
          }
        ]
      }
    ]
  },
  author: {
    name: 'John Doe',
    email: 'john@example.com'
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 5,
  tags: ['web development', 'tutorial', 'beginner'],
  referenceLinks: ['https://example.com'],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'A guide to modern web development',
    keywords: ['web', 'development', 'tutorial']
  },
  customHeader: {
    showLogo: false,
    logoUrl: undefined
  },
  customFooter: {
    logoUrl: undefined,
    showDefaultLinks: true,
    links: []
  }
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://api.example.com';

export default function Template1Example() {
  return <Template1Minimal blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

