import TemplateGradient from '../components/template6';

// Example blog data - Replace this with actual data from your API
const exampleBlog = {
  _id: 'example-6',
  title: 'The Future of Digital Innovation in Modern Web Design',
  slug: 'future-digital-innovation-modern-web-design',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 6: Luxury Dark Theme design.'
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
            text: 'In the rapidly evolving landscape of web development, staying ahead of the curve requires not just technical expertise, but a deep understanding of emerging trends and user expectations. This comprehensive guide explores the cutting-edge techniques that are shaping the future of digital experiences.'
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'The intersection of design and technology has never been more exciting. As we push the boundaries of what\'s possible on the web, we\'re discovering new ways to engage users, tell stories, and create meaningful interactions that resonate on a deeper level.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Understanding the Fundamentals' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Before diving into advanced techniques, it\'s crucial to establish a solid foundation. The principles of good design remain constant even as technologies evolve. User-centered thinking, accessibility, and performance optimization form the bedrock of any successful digital product.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Core Principles' }]
      },
      {
        type: 'bulletList',
        content: [
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Performance-first architecture that prioritizes speed and efficiency' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Responsive design patterns that adapt seamlessly across all devices' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Accessibility standards ensuring inclusive experiences for all users' }]
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Advanced Techniques' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Modern web development offers an incredible toolkit for creating immersive experiences. From advanced CSS features like Grid and Custom Properties to JavaScript frameworks that enable complex state management, developers today have unprecedented power at their fingertips.'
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
            text: 'The journey of mastering web development is ongoing. As technologies evolve and user expectations grow, we must continue learning, experimenting, and pushing boundaries. The future belongs to those who embrace change while staying grounded in fundamental principles.'
          }
        ]
      }
    ]
  },
  author: {
    name: 'Alexandra Chen',
    email: 'alexandra@example.com',
    company: {
      name: 'Tech Innovations',
      email: 'contact@techinnovations.com'
    }
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 12,
  tags: ['Technology', 'Design', 'Innovation'],
  referenceLinks: [
    'https://example.com/reference1',
    'https://example.com/reference2'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Exploring the future of digital innovation in modern web design',
    keywords: ['web', 'design', 'innovation', 'technology']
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

export default function Template6Page() {
  return <TemplateGradient blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

