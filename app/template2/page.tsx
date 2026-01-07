import Template2Bold from '../components/template2-bold';

// Example blog data - Replace this with actual data from your API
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
        content: [{ type: 'text', text: 'Welcome to Bold Design' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This template features a vibrant, playful design inspired by Bumble. It uses bold colors, rounded elements, and engaging visuals to create an exciting reading experience.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Standout Features' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'The bold template includes:'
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
                content: [{ type: 'text', text: 'Gradient hero section with vibrant colors' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Rounded elements throughout the design' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Playful color scheme with yellow and orange gradients' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Engaging email signup form' }]
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Design Approach' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This template embraces boldness and playfulness. The design uses vibrant gradients, rounded corners, and friendly typography to create an approachable and engaging user experience that encourages interaction.'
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
                text: 'Great design is not just about how it looks, but how it makes people feel.'
              }
            ]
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
  tags: ['content', 'marketing', 'strategy', 'design'],
  referenceLinks: [
    'https://example.com/reference1',
    'https://example.com/reference2'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Learn how to create engaging content that converts visitors',
    keywords: ['content', 'marketing', 'engagement', 'strategy']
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

export default function Template2Page() {
  return <Template2Bold blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

