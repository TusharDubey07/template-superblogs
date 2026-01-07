import Template3Modern from '../components/template3';

// Example blog data - Replace this with actual data from your API
const exampleBlog = {
  _id: 'example-3',
  title: 'Building Modern Web Applications with Next.js and TypeScript',
  slug: 'building-modern-web-apps',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 3: Modern design.'
          }
        ]
      }
    ]
  },
  richTextContent: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Modern web development has evolved significantly over the past few years. With the rise of frameworks like Next.js and the adoption of TypeScript, developers now have powerful tools at their disposal to build robust, scalable applications.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Why Next.js?' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Next.js has become the go-to framework for React developers who want to build production-ready applications. It provides server-side rendering, static site generation, and a fantastic developer experience out of the box.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Key Features' }]
      },
      {
        type: 'bulletList',
        content: [
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    marks: [{ type: 'bold' }],
                    text: 'Server-Side Rendering (SSR):'
                  },
                  { type: 'text', text: ' Improve SEO and initial page load performance' }
                ]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    marks: [{ type: 'bold' }],
                    text: 'Static Site Generation (SSG):'
                  },
                  { type: 'text', text: ' Build fast, static pages at build time' }
                ]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [
                  {
                    type: 'text',
                    marks: [{ type: 'bold' }],
                    text: 'API Routes:'
                  },
                  { type: 'text', text: ' Create backend endpoints within your Next.js application' }
                ]
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'TypeScript Integration' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'TypeScript brings type safety to your JavaScript code, making it easier to catch bugs early and improve code maintainability. When combined with Next.js, you get a powerful development environment that scales with your application.'
          }
        ]
      },
      {
        type: 'blockquote',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                marks: [{ type: 'italic' }],
                text: 'TypeScript is not just about catching errors - it\'s about enabling better tooling, documentation, and developer experience.'
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Best Practices' }]
      },
      {
        type: 'orderedList',
        content: [
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Use TypeScript strict mode for maximum type safety' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Leverage Next.js Image component for optimized images' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Implement proper error boundaries and loading states' }]
              }
            ]
          }
        ]
      }
    ]
  },
  author: {
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    company: {
      name: 'TechCorp',
      email: 'hello@techcorp.com'
    }
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 8,
  tags: ['Next.js', 'TypeScript', 'Web Development', 'React', 'Frontend'],
  referenceLinks: [
    'https://nextjs.org/docs',
    'https://www.typescriptlang.org/docs/',
    'https://react.dev'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Learn how to build modern web applications with Next.js and TypeScript',
    keywords: ['Next.js', 'TypeScript', 'Web Development', 'React']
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

export default function Template3Page() {
  return <Template3Modern blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

