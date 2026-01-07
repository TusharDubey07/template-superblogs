"use client"

import { useState, useEffect, useRef } from "react"

type Theme = {
  name: string
  bg: string
  text: string
  accent: string
}

interface Blog {
  _id: string;
  title: string;
  slug: string;
  content?: any;
  richTextContent?: any;
  author?: {
    name?: string;
    email?: string;
    company?: {
      name?: string;
      email?: string;
    };
  };
  publishedAt?: string;
  createdAt: string;
  readTime?: number;
  tags?: string[];
  referenceLinks?: string[];
  coverImageUrl?: string;
  seoMeta?: {
    description?: string;
    keywords?: string[];
  };
  customHeader?: {
    showLogo?: boolean;
    logoUrl?: string;
  };
  customFooter?: {
    logoUrl?: string;
    showDefaultLinks?: boolean;
    links?: Array<{ label: string; url: string; target?: string }>;
  };
  googleAnalyticsId?: string;
  googleAdSenseId?: string;
}

interface Template6Props {
  blog: Blog;
  apiBaseUrl: string;
}

const themes: Theme[] = [
  {
    name: 'Dark',
    bg: '#18181b', // zinc-950
    text: '#f4f4f5', // zinc-100
    accent: '#667eea', // purple-blue
  },
  {
    name: 'Ocean',
    bg: '#0f172a', // slate-900
    text: '#f1f5f9', // slate-100
    accent: '#3b82f6', // blue-500
  },
  {
    name: 'Forest',
    bg: '#064e3b', // emerald-950
    text: '#ecfdf5', // emerald-50
    accent: '#10b981', // emerald-500
  },
]

export default function TemplateGradient({ blog, apiBaseUrl }: Template6Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false)
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0])
  const [showThemeMenu, setShowThemeMenu] = useState(false)
  const themeMenuRef = useRef<HTMLDivElement>(null)

  // Close theme menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setShowThemeMenu(false)
      }
    }

    if (showThemeMenu) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showThemeMenu])

  const renderRichTextContent = (content: any): string => {
    if (!content) return '<p>No content available</p>';
    
    if (typeof content === 'string') {
      let cleaned = content
        .replace(/<p>/gi, '')
        .replace(/<\/p>/gi, '')
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      
      cleaned = cleaned
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
      
      try {
        content = JSON.parse(cleaned);
      } catch (e) {
        const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          try {
            content = JSON.parse(jsonMatch[0]);
          } catch (e2) {
            return '<p>' + cleaned.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</p>';
          }
        } else {
          return '<p>' + cleaned.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</p>';
        }
      }
    }

    if (typeof content === 'object' && content.type === 'doc' && Array.isArray(content.content)) {
      return renderNodes(content.content);
    }

    return '<p>Invalid content format</p>';
  };

  const renderNodes = (nodes: any[]): string => {
    return nodes.map(node => {
      switch (node.type) {
        case 'paragraph':
          return '<p>' + renderInlineContent(node.content || []) + '</p>';
        case 'heading':
          const level = node.attrs?.level || 1;
          const text = renderInlineContent(node.content || []);
          const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
          return '<h' + level + ' id="' + id + '">' + text + '</h' + level + '>';
        case 'bulletList':
          return '<ul>' + renderNodes(node.content || []) + '</ul>';
        case 'orderedList':
          return '<ol>' + renderNodes(node.content || []) + '</ol>';
        case 'listItem':
          return '<li>' + renderNodes(node.content || []) + '</li>';
        case 'blockquote':
          return '<blockquote>' + renderNodes(node.content || []) + '</blockquote>';
        case 'codeBlock':
          return '<pre><code>' + escapeHtml(renderInlineContent(node.content || [])) + '</code></pre>';
        case 'hardBreak':
          return '<br />';
        case 'image':
          const src = node.attrs?.src || node.attrs?.url || '';
          const alt = node.attrs?.alt || '';
          return '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '" />';
        default:
          return renderNodes(node.content || []);
      }
    }).join('');
  };

  const renderInlineContent = (content: any[]): string => {
    return content.map(node => {
      if (node.type === 'text') {
        let text = escapeHtml(node.text || '');
        if (node.marks) {
          node.marks.forEach((mark: any) => {
            switch (mark.type) {
              case 'bold':
                text = '<strong>' + text + '</strong>';
                break;
              case 'italic':
                text = '<em>' + text + '</em>';
                break;
              case 'code':
                text = '<code>' + text + '</code>';
                break;
              case 'link':
                const href = mark.attrs?.href || '#';
                text = '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">' + text + '</a>';
                break;
            }
          });
        }
        return text;
      }
      return renderNodes([node]);
    }).join('');
  };

  const escapeHtml = (text: string): string => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  };

  const blogContent = renderRichTextContent(blog.richTextContent || blog.content);
  const headings = blogContent.match(/<h[2-3][^>]*id="([^"]*)"[^>]*>([^<]+)<\/h[2-3]>/g) || [];
  const tocItems = headings.map((heading) => {
    const idMatch = heading.match(/id="([^"]*)"/);
    const textMatch = heading.match(/>([^<]+)</);
    const id = idMatch ? idMatch[1] : '';
    const text = textMatch ? textMatch[1] : '';
    return text;
  });

  return (
    <div 
      className="min-h-screen transition-colors duration-300"
      style={{
        backgroundColor: currentTheme.bg,
        color: currentTheme.text,
      }}
    >
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        :root {
          --accent-color: ${currentTheme.accent};
          --accent-color-2: ${currentTheme.accent}dd;
          --accent-color-3: ${currentTheme.accent}aa;
        }
        
        body {
          background-color: ${currentTheme.bg};
          color: ${currentTheme.text};
          transition: background-color 0.3s ease, color 0.3s ease;
        }
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--accent-color) 0%, var(--accent-color-2) 50%, var(--accent-color-3) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          background-size: 200% auto;
          animation: gradient-shift 8s ease infinite;
        }

        .gradient-border {
          position: relative;
          background: linear-gradient(135deg, var(--accent-color) 0%, var(--accent-color-2) 50%, var(--accent-color-3) 100%);
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }

        .gradient-bg {
          background: linear-gradient(135deg, var(--accent-color) 0%, var(--accent-color-2) 50%, var(--accent-color-3) 100%);
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }
        
        .theme-switcher {
          position: relative;
        }
        
        .theme-menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          right: 0;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.75rem;
          padding: 0.5rem;
          min-width: 180px;
          z-index: 1000;
        }
        
        .theme-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .theme-option:hover {
          background: rgba(255, 255, 255, 0.1);
        }
        
        .theme-option.active {
          background: rgba(255, 255, 255, 0.15);
        }
        
        .theme-preview {
          width: 2rem;
          height: 2rem;
          border-radius: 0.5rem;
          border: 2px solid rgba(255, 255, 255, 0.2);
        }

        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .hover-glow:hover {
          box-shadow: 0 0 30px rgba(102, 126, 234, 0.4);
        }

        .prose-custom h2 {
          font-size: 2rem;
          font-weight: 700;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }

        .prose-custom h3 {
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }

        .prose-custom p {
          font-size: 1.125rem;
          line-height: 1.8;
          margin-bottom: 1.5rem;
          color: #d4d4d8;
        }

        .prose-custom ul, .prose-custom ol {
          margin: 1.5rem 0;
          padding-left: 1.75rem;
        }

        .prose-custom li {
          margin-bottom: 0.75rem;
          font-size: 1.125rem;
          line-height: 1.7;
          color: #d4d4d8;
        }

        .prose-custom code {
          background: rgba(255, 255, 255, 0.05);
          padding: 0.25rem 0.5rem;
          border-radius: 0.375rem;
          font-size: 0.9em;
          font-family: 'Courier New', monospace;
          color: var(--accent-color);
        }

        .prose-custom pre {
          background: rgba(0, 0, 0, 0.3);
          padding: 1.5rem;
          border-radius: 0.75rem;
          overflow-x: auto;
          margin: 2rem 0;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .prose-custom blockquote {
          border-left: 4px solid var(--accent-color);
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
          color: rgba(255, 255, 255, 0.6);
        }

        .prose-custom a {
          color: var(--accent-color);
          text-decoration: none;
          transition: color 0.2s;
        }

        .prose-custom a:hover {
          opacity: 0.8;
        }

        .tag {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          padding: 0.375rem 0.875rem;
          border-radius: 9999px;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.2s;
        }

        .tag:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: var(--accent-color);
        }
      `}</style>

      {/* Header */}
      <header 
        className="sticky top-0 z-50 glass-card border-b transition-colors duration-300"
        style={{ borderColor: `${currentTheme.text}15` }}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold gradient-text">NEXUS</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
             
              <div className="theme-switcher" ref={themeMenuRef}>
                <button
                  onClick={() => setShowThemeMenu(!showThemeMenu)}
                  className="px-4 py-2 glass-card rounded-lg text-sm font-medium hover:opacity-80 transition-all flex items-center gap-2"
                  style={{ color: currentTheme.text }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  Theme
                </button>
                {showThemeMenu && (
                  <div className="theme-menu">
                    {themes.map((theme) => (
                      <div
                        key={theme.name}
                        className={`theme-option ${currentTheme.name === theme.name ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTheme(theme)
                          setShowThemeMenu(false)
                        }}
                        style={{ color: theme.text }}
                      >
                        <div
                          className="theme-preview"
                          style={{
                            backgroundColor: theme.bg,
                            borderColor: theme.text,
                          }}
                        />
                        <span className="text-sm font-medium">{theme.name}</span>
                        {currentTheme.name === theme.name && (
                          <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
             
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div 
                className="md:hidden mt-4 pb-4 border-t pt-4 transition-colors duration-300"
                style={{ borderColor: `${currentTheme.text}15` }}
              >
                <div className="flex flex-col gap-4">
                  
                  <div className="theme-switcher">
                    <button
                      onClick={() => setShowThemeMenu(!showThemeMenu)}
                      className="px-4 py-2 glass-card rounded-lg text-sm font-medium hover:opacity-80 transition-all flex items-center gap-2 w-full justify-center"
                      style={{ color: currentTheme.text }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                      Theme
                    </button>
                    {showThemeMenu && (
                      <div className="theme-menu">
                        {themes.map((theme) => (
                          <div
                            key={theme.name}
                            className={`theme-option ${currentTheme.name === theme.name ? 'active' : ''}`}
                            onClick={() => {
                              setCurrentTheme(theme)
                              setShowThemeMenu(false)
                            }}
                            style={{ color: theme.text }}
                          >
                            <div
                              className="theme-preview"
                              style={{
                                backgroundColor: theme.bg,
                                borderColor: theme.text,
                              }}
                            />
                            <span className="text-sm font-medium">{theme.name}</span>
                            {currentTheme.name === theme.name && (
                              <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                </div>
              </div>
            )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <div className="max-w-4xl">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm mb-6" style={{ color: `${currentTheme.text}80` }}>
              <a href="#" className="hover:opacity-100 transition-opacity" style={{ color: currentTheme.text }}>
                Home
              </a>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <a href="#" className="hover:opacity-100 transition-opacity" style={{ color: currentTheme.text }}>
                Technology
              </a>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Article</span>
            </div>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).map((tag: string, index: number) => (
                  <span key={index} className="tag">{tag.trim()}</span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="text-5xl lg:text-7xl font-black mb-8 leading-tight text-balance">
              {blog.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm" style={{ color: `${currentTheme.text}80` }}>
              {blog.author && typeof blog.author === 'object' && (
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold">
                    {blog.author.company && typeof blog.author.company === 'object' 
                      ? (blog.author.company.name?.charAt(0) || 'C')
                      : (blog.author.name?.charAt(0) || 'A')}
                  </div>
                  <div>
                    <div className="font-semibold" style={{ color: currentTheme.text }}>
                      {blog.author.company && typeof blog.author.company === 'object' 
                        ? blog.author.company.name 
                        : blog.author.name || 'Anonymous'}
                    </div>
                    {blog.author.company && typeof blog.author.company === 'object' && blog.author.name && (
                      <div>{blog.author.name}</div>
                    )}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span>{new Date(blog.publishedAt || blog.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}</span>
              </div>
              {blog.readTime && blog.readTime > 0 && (
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{blog.readTime} min read</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Table of Contents - Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <div className="glass-card rounded-2xl p-6 hover-glow transition-all">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 gradient-text">Table of Contents</h3>
                <nav className="space-y-3">
                  {tocItems.length > 0 ? (
                    tocItems.map((item, index) => {
                      const id = item.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                      return (
                        <a
                          key={index}
                          href={`#${id}`}
                          className="block text-sm text-zinc-400 hover:text-zinc-100 transition-colors leading-relaxed"
                        >
                          {item}
                        </a>
                      );
                    })
                  ) : (
                    <p className="text-sm text-zinc-400">No table of contents available</p>
                  )}
                </nav>
              </div>

              {/* Share Card */}
              <div className="glass-card rounded-2xl p-6 mt-6 hover-glow transition-all">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Share</h3>
                <div className="flex flex-col gap-3">
                  <button className="flex items-center gap-3 text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </div>
                    <span>Facebook</span>
                  </button>
                  <button className="flex items-center gap-3 text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                      </svg>
                    </div>
                    <span>Twitter</span>
                  </button>
                  <button className="flex items-center gap-3 text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </div>
                    <span>LinkedIn</span>
                  </button>
                  <button className="flex items-center gap-3 text-sm text-zinc-400 hover:text-zinc-100 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </div>
                    <span>Copy Link</span>
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Article Content */}
          <article className="lg:col-span-6">
            <div className="prose-custom" dangerouslySetInnerHTML={{ __html: blogContent }} />

            {blog.referenceLinks && blog.referenceLinks.length > 0 && (
              <section className="mt-16 glass-card rounded-2xl p-8 hover-glow transition-all">
                <h2 className="text-2xl font-bold mb-6 gradient-text">References</h2>
                <ol className="list-decimal list-inside space-y-2">
                  {blog.referenceLinks.map((link: string, index: number) => (
                    <li key={index}>
                      <a href={link} target="_blank" rel="noopener noreferrer" className="text-sm" style={{ color: currentTheme.text }}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Author Bio */}
            {blog.author && typeof blog.author === 'object' && (
              <div className="mt-16 glass-card rounded-2xl p-8 hover-glow transition-all">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 rounded-2xl gradient-bg flex-shrink-0 flex items-center justify-center text-white font-bold text-2xl">
                    {blog.author.company && typeof blog.author.company === 'object' 
                      ? (blog.author.company.name?.charAt(0) || 'C')
                      : (blog.author.name?.charAt(0) || 'A')}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2" style={{ color: currentTheme.text }}>
                      {blog.author.company && typeof blog.author.company === 'object' 
                        ? blog.author.company.name 
                        : blog.author.name || 'Anonymous'}
                    </h3>
                    {blog.author.company && typeof blog.author.company === 'object' && blog.author.name && (
                      <p className="text-sm mb-4" style={{ color: `${currentTheme.text}80` }}>{blog.author.name}</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* Right Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              {/* Newsletter Card */}
              <div
                className="glass-card rounded-2xl p-6 hover-glow transition-all gradient-border"
                style={{ padding: "2px" }}
              >
                <div className="bg-zinc-950 rounded-2xl p-6">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Subscribe to Newsletter</h3>
                  <p className="text-sm text-zinc-400 mb-4">
                    Get the latest insights delivered straight to your inbox every week.
                  </p>
                  <button
                    onClick={() => setIsNewsletterOpen(true)}
                    className="w-full px-6 py-3 gradient-bg rounded-xl text-white font-semibold hover-glow transition-all"
                  >
                    Subscribe Now
                  </button>
                </div>
              </div>

              {/* Popular Articles */}
              

              {/* Categories */}
              <div className="glass-card rounded-2xl p-6 hover-glow transition-all">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  {["Design", "Development", "Tech", "AI", "UX", "Code"].map((cat) => (
                    <a key={cat} href="#" className="tag">
                      {cat}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Newsletter Modal */}
      {isNewsletterOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div
            className="glass-card rounded-3xl p-8 max-w-md w-full hover-glow gradient-border"
            style={{ padding: "2px" }}
          >
            <div className="bg-zinc-950 rounded-3xl p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <button
                  onClick={() => setIsNewsletterOpen(false)}
                  className="text-zinc-400 hover:text-zinc-100 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <h2 className="text-3xl font-bold mb-3 gradient-text">Join Our Newsletter</h2>
              <p className="text-zinc-400 mb-6">
                Subscribe to get exclusive content, industry insights, and the latest updates delivered weekly.
              </p>
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-purple-500 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full px-6 py-3 gradient-bg rounded-xl text-white font-semibold hover-glow transition-all"
                >
                  Subscribe Now
                </button>
              </form>
              <p className="text-xs text-zinc-500 mt-4 text-center">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xl font-bold gradient-text">NEXUS</span>
              </div>
              <p className="text-sm text-zinc-400">
                Exploring the future of digital innovation through insightful articles and cutting-edge perspectives.
              </p>
            </div>
           
            
          </div>
         
        </div>
      </footer>
    </div>
  )
}
