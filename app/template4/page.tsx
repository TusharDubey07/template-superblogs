import TemplateModern from '../components/template4';

// Example blog data - Replace this with actual data from your API
const exampleBlog = {
  _id: 'example-4',
  title: 'The Future of Web Development: Trends and Innovations',
  slug: 'future-of-web-development-trends',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 4: Content Hub design.'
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
            text: 'The web development landscape is constantly evolving, with new technologies and frameworks emerging regularly. Understanding these trends is crucial for staying ahead in the industry.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Emerging Technologies' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Several technologies are shaping the future of web development, including serverless architectures, edge computing, and progressive web applications.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Serverless Architecture' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Serverless computing allows developers to build and run applications without managing servers. This approach offers scalability, cost-effectiveness, and faster deployment times.'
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
                content: [
                  {
                    type: 'text',
                    marks: [{ type: 'bold' }],
                    text: 'Automatic Scaling:'
                  },
                  { type: 'text', text: ' Applications scale automatically based on demand' }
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
                    text: 'Cost Efficiency:'
                  },
                  { type: 'text', text: ' Pay only for the compute time you use' }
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
                    text: 'Faster Deployment:'
                  },
                  { type: 'text', text: ' Deploy code without server management overhead' }
                ]
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Progressive Web Applications' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'PWAs combine the best of web and mobile applications, offering offline functionality, push notifications, and app-like experiences through web browsers.'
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
                text: 'Progressive Web Apps represent the next evolution in web technology, bridging the gap between native and web experiences.'
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Conclusion' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'The future of web development is exciting and full of possibilities. By staying informed about emerging trends and technologies, developers can build better, more efficient applications that meet the evolving needs of users.'
          }
        ]
      }
    ]
  },
  author: {
    name: 'Alex Thompson',
    email: 'alex@example.com',
    company: {
      name: 'TechVision',
      email: 'hello@techvision.com'
    }
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 6,
  tags: ['Web Development', 'Technology', 'Innovation', 'Future Trends'],
  referenceLinks: [
    'https://example.com/serverless-guide',
    'https://example.com/pwa-resources',
    'https://example.com/web-trends-2024'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Explore the latest trends and innovations shaping the future of web development',
    keywords: ['web development', 'technology', 'trends', 'innovation']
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

export default function Template4Page() {
  return <TemplateModern blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

