/**
 * Example usage of Template 2: Bold & Playful
 * 
 * This is an example of how to use the bold template.
 * In production, you would fetch the blog data from your API.
 */

import Template2Bold from '../components/template2-bold';

// Example blog data structure
const exampleBlog = {
  _id: 'example-2',
  title: 'Creating Engaging Content That Converts',
  slug: 'creating-engaging-content-that-converts',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 2: Bold & Playful design.'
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
        content: [{ type: 'text', text: 'Welcome' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This template features a vibrant, playful design inspired by Bumble.'
          }
        ]
      }
    ]
  },
  author: {
    name: 'Jane Smith',
    email: 'jane@example.com',
    company: {
      name: 'ContentNexus',
      email: 'hello@contentnexus.com'
    }
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 7,
  tags: ['content', 'marketing', 'strategy'],
  referenceLinks: ['https://example.com'],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Learn how to create engaging content',
    keywords: ['content', 'marketing', 'engagement']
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

export default function Template2Example() {
  return <Template2Bold blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

