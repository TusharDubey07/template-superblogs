import TemplateMinimal from '../components/template7';

// Example blog data - Replace this with actual data from your API
const exampleBlog = {
  _id: 'example-7',
  title: 'Back to Fiction: What I\'m Reading This Summer',
  slug: 'back-to-fiction-reading-this-summer',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 7: Minimal Personal design.'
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
            text: 'Welcome to your blog post. Use this space to connect with your readers and potential customers in a way that\'s current and interesting. Think of it as an ongoing conversation where you can share updates about business, trends, news, and more.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Design with Ease' }]
      },
      {
        type: 'blockquote',
        content: [
          {
            type: 'paragraph',
            content: [
              {
                type: 'text',
                text: 'Do you have a design in mind for your blog? Whether you prefer a trendy postcard look or you\'re going for a more editorial style blog - there\'s a stunning layout for everyone.'
              }
            ]
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Every layout comes with the latest social features built in. Readers will be able to easily share posts on social networks like Facebook and Twitter, view how many people have liked a post, made comments and more. With Wix, building your online community has never been easier.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Create Relevant Content' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'You\'ll be posting loads of engaging content, so be sure to keep your blog organized with Categories that also allow readers to explore more of what interests them. Each category of your blog has its own page that\'s fully customizable. Add a catchy title, a brief description and a beautiful image to the category page header to truly make it your own. You can also add tags (#vacation #dream #summer) throughout your posts to reach more people, and help visitors search for relevant content.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Writing from the Heart' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Blogging lets your site visitors know more about you and your products or services. Include your story, what inspires you, and what you care about. Let your personality shine through in your writing, and don\'t be afraid to share anecdotes and experiences that make you unique.'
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
                content: [{ type: 'text', text: 'Share personal stories that connect with your audience' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Use descriptive language to paint vivid pictures' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Keep paragraphs short and scannable' }]
              }
            ]
          },
          {
            type: 'listItem',
            content: [
              {
                type: 'paragraph',
                content: [{ type: 'text', text: 'Include images and media to break up text' }]
              }
            ]
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Writing with authenticity creates a connection with readers. They want to hear from real people with real experiences. Don\'t worry about being perfect – focus on being genuine and your unique voice will naturally emerge.'
          }
        ]
      }
    ]
  },
  author: {
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    company: {
      name: 'Personal Blog',
      email: 'contact@personalblog.com'
    }
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 5,
  tags: ['Fiction', 'Reading', 'Books', 'Summer'],
  referenceLinks: [
    'https://example.com/book-recommendations',
    'https://example.com/summer-reading-list'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Discover what I\'m reading this summer and get inspired for your own reading list',
    keywords: ['books', 'reading', 'fiction', 'summer', 'literature']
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

export default function Template7Page() {
  return <TemplateMinimal blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

