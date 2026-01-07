import TemplateTheHours from '../components/template8';

// Example blog data - Replace this with actual data from your API
const exampleBlog = {
  _id: 'example-8',
  title: 'Demonstrations across EU break out',
  slug: 'demonstrations-across-eu-break-out',
  content: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'This is an example blog post using Template 8: TheHours news blog design.'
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
            text: 'You\'ll be posting loads of engaging content, so be sure to keep your blog organized with Categories that also allow readers to explore more of what interests them. Each category of your blog has its own page that\'s fully customizable. Add a catchy title, a brief description and a beautiful image to the category page header to truly make it your own.'
          }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 2 },
        content: [{ type: 'text', text: 'Stun Your Readers' }]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Be original, show off your style, and tell your story. Blogging is a great way to connect with your audience and keep them coming back. It also helps with SEO, as search engines love fresh content. So what are you waiting for? Start creating amazing content today!'
          }
        ]
      },
      {
        type: 'paragraph',
        content: [
          {
            type: 'text',
            text: 'Your blog is more than just a platform to share your thoughts - it\'s a powerful tool to build your brand, engage with your audience, and establish yourself as an authority in your field. Take advantage of multimedia elements like images, videos, and infographics to make your posts more engaging and shareable.'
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
            text: 'Remember, consistency is key when it comes to blogging. Set a schedule and stick to it, whether that\'s posting once a week or once a day. Your readers will come to expect and look forward to your content. And don\'t forget to engage with your audience through comments and social media - building a community is what blogging is all about!'
          }
        ]
      }
    ]
  },
  author: {
    name: 'Admin',
    email: 'admin@thehours.com',
    company: {
      name: 'TheHours',
      email: 'contact@thehours.com'
    }
  },
  publishedAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  readTime: 5,
  tags: ['News', 'Politics', 'Opinion', 'EU'],
  referenceLinks: [
    'https://example.com/eu-demonstrations',
    'https://example.com/policy-analysis'
  ],
  coverImageUrl: undefined,
  seoMeta: {
    description: 'Breaking news about demonstrations across the European Union and their impact on policy and society.',
    keywords: ['EU', 'demonstrations', 'news', 'politics', 'Europe']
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

export default function Template8Page() {
  return <TemplateTheHours blog={exampleBlog} apiBaseUrl={apiBaseUrl} />;
}

