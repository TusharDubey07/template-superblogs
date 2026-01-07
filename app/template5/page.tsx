import TemplateEditorial from '../components/template5';

// Example blog data - Replace this with actual data from your API
const exampleBlog = {
  _id: 'example-5',
  title: 'The Art of Thoughtful Design: Creating Meaningful Experiences',
  slug: 'art-of-thoughtful-design',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 5: Editorial design.'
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
            text: 'Design is not merely about aesthetics—it\'s about creating meaningful connections between people and the products, services, and experiences they interact with. In an increasingly digital world, thoughtful design has become more important than ever.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Understanding User Needs' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'The foundation of great design lies in understanding the people who will use what you create. This requires empathy, research, and a genuine desire to solve real problems.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Empathy in Design' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Empathy allows designers to step into the shoes of their users, understanding their frustrations, desires, and motivations. This understanding informs every decision in the design process.'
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
                    text: 'User Research:'
                  },
                  { type: 'text', text: ' Conduct interviews, surveys, and observations to understand user behavior' }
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
                    text: 'Persona Development:'
                  },
                  { type: 'text', text: ' Create detailed user personas to guide design decisions' }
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
                    text: 'Journey Mapping:'
                  },
                  { type: 'text', text: ' Visualize the user\'s experience from start to finish' }
                ]
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'The Power of Simplicity' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Simplicity is the ultimate sophistication. Great design removes unnecessary complexity, allowing users to focus on what truly matters.'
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
                text: 'Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.'
              }
            ]
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Design Principles' }]
      },
      {
        type: 'orderedList',
        content: [
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Clarity over cleverness' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Consistency in patterns and interactions' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Accessibility for all users' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Iterative improvement based on feedback' }]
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
            text: 'Thoughtful design is a continuous journey of learning, iterating, and improving. By putting users at the center of the design process and embracing simplicity, we can create experiences that truly make a difference.'
          }
        ]
      }
    ]
  },
  author: {
    name: 'Emma Rodriguez',
    email: 'emma@example.com',
    company: {
      name: 'Design Studio',
      email: 'hello@designstudio.com'
    }
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 7,
  tags: ['Design', 'UX', 'Editorial'],
  referenceLinks: [
    'https://example.com/design-principles',
    'https://example.com/user-research-guide',
    'https://example.com/design-thinking'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Explore the art of thoughtful design and learn how to create meaningful user experiences',
    keywords: ['design', 'UX', 'user experience', 'design thinking']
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

export default function Template5Page() {
  return <TemplateEditorial blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

