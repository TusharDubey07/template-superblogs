import Template1Minimal from '../components/template1-minimal';

// Example blog data - Replace this with actual data from your API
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
            text: 'This template features a clean, minimal design inspired by Canva. It focuses on readability and a professional appearance.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Key Features' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'The minimal template includes:'
          }
        ]
      },
      {
        type: 'bulletList',
        content: [
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Clean typography and spacing' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Table of contents sidebar' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Email signup form' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Contact modal' }]
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Design Philosophy' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This template emphasizes simplicity and clarity. The design uses ample white space, subtle borders, and a monochromatic color scheme to create a professional and focused reading experience.'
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
  tags: ['web development', 'tutorial', 'beginner', 'design'],
  referenceLinks: [
    'https://example.com/reference1',
    'https://example.com/reference2'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'A guide to modern web development with minimal design',
    keywords: ['web', 'development', 'tutorial', 'minimal']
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

export default function Template1Page() {
  return <Template1Minimal blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

