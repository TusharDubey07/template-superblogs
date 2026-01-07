"use client"

import { useState, useEffect, useRef } from "react"

type Theme = {
  name: string
  bg: string
  text: string
  border: string
  accent: string
  muted: string
}

interface Blog {
  _id: string
  title: string
  slug: string
  content?: any
  richTextContent?: any
  author?: {
    name?: string
    email?: string
    company?: {
      name?: string
      email?: string
    }
  }
  publishedAt?: string
  createdAt: string
  readTime?: number
  tags?: string[]
  referenceLinks?: string[]
  coverImageUrl?: string
  seoMeta?: {
    description?: string
    keywords?: string[]
  }
  customHeader?: {
    showLogo?: boolean
    logoUrl?: string
  }
  customFooter?: {
    logoUrl?: string
    showDefaultLinks?: boolean
    links?: Array<{ label: string; url: string; target?: string }>
  }
}

interface TemplateMinimalProps {
  blog: Blog
  apiBaseUrl: string
}

const themes: Theme[] = [
  {
    name: 'Classic',
    bg: '#ffffff',
    text: '#000000',
    border: '#000000',
    accent: '#7c3aed',
    muted: '#f3f4f6',
  },
  {
    name: 'Warm',
    bg: '#fef9f3',
    text: '#3c2414',
    border: '#3c2414',
    accent: '#d97706',
    muted: '#fef3e2',
  },
  {
    name: 'Cool',
    bg: '#f8fafc',
    text: '#1e293b',
    border: '#1e293b',
    accent: '#3b82f6',
    muted: '#e2e8f0',
  },
]

export default function TemplateMinimal({ blog, apiBaseUrl }: TemplateMinimalProps) {
  const [showCommentBox, setShowCommentBox] = useState(false)
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0])
  const [showThemeMenu, setShowThemeMenu] = useState(false)
  const [currentYear, setCurrentYear] = useState<number>(2025)
  const themeMenuRef = useRef<HTMLDivElement>(null)

  // Set current year on client side to avoid hydration mismatch
  useEffect(() => {
    setCurrentYear(new Date().getFullYear())
  }, [])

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
    if (!content) return "<p>No content available</p>"

    if (typeof content === "string") {
      let cleaned = content
        .replace(/<p>/gi, "")
        .replace(/<\/p>/gi, "")
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim()

      cleaned = cleaned
        .replace(/&quot;/g, '"')
        .replace(/&#039;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")

      try {
        content = JSON.parse(cleaned)
      } catch (e) {
        const jsonMatch = cleaned.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          try {
            content = JSON.parse(jsonMatch[0])
          } catch (e2) {
            return `<p>${escapeHtml(cleaned)}</p>`
          }
        } else {
          return `<p>${escapeHtml(cleaned)}</p>`
        }
      }
    }

    if (typeof content === "object" && content.type === "doc" && Array.isArray(content.content)) {
      return renderNodes(content.content)
    }

    if (typeof content === "object" && Array.isArray(content.content)) {
      return renderNodes(content.content)
    }

    return "<p>Invalid content format</p>"
  }

  const renderNodes = (nodes: any[]): string => {
    return nodes
      .map((node) => {
        switch (node.type) {
          case "paragraph":
            return "<p>" + renderInlineContent(node.content || []) + "</p>"
          case "heading":
            const level = node.attrs?.level || 1
            const text = renderInlineContent(node.content || [])
            const id = text
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "")
            return `<h${level} id="${id}">${text}</h${level}>`
          case "bulletList":
            return "<ul>" + renderNodes(node.content || []) + "</ul>"
          case "orderedList":
            return "<ol>" + renderNodes(node.content || []) + "</ol>"
          case "listItem":
            return "<li>" + renderNodes(node.content || []) + "</li>"
          case "blockquote":
            return "<blockquote>" + renderNodes(node.content || []) + "</blockquote>"
          case "codeBlock":
            return "<pre><code>" + escapeHtml(renderInlineContent(node.content || [])) + "</code></pre>"
          case "hardBreak":
            return "<br />"
          case "image":
            const src = node.attrs?.src || node.attrs?.url || ""
            const alt = node.attrs?.alt || ""
            return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" />`
          default:
            return renderNodes(node.content || [])
        }
      })
      .join("")
  }

  const renderInlineContent = (content: any[]): string => {
    return content
      .map((node) => {
        if (node.type === "text") {
          let text = escapeHtml(node.text || "")
          if (node.marks) {
            node.marks.forEach((mark: any) => {
              switch (mark.type) {
                case "bold":
                  text = "<strong>" + text + "</strong>"
                  break
                case "italic":
                  text = "<em>" + text + "</em>"
                  break
                case "code":
                  text = "<code>" + text + "</code>"
                  break
                case "link":
                  const href = mark.attrs?.href || "#"
                  text = '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">' + text + "</a>"
                  break
              }
            })
          }
          return text
        }
        return renderNodes([node])
      })
      .join("")
  }

  const escapeHtml = (text: string): string => {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;")
  }

  const blogContent = renderRichTextContent(blog.richTextContent || blog.content)
  const headings = blogContent.match(/<h[2-3][^>]*id="([^"]*)"[^>]*>([^<]+)<\/h[2-3]>/g) || []
  const tocItems = headings.map((heading) => {
    const idMatch = heading.match(/id="([^"]*)"/)
    const textMatch = heading.match(/>([^<]+)</)
    const id = idMatch ? idMatch[1] : ""
    const text = textMatch ? textMatch[1] : ""
    return text
  })

  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundColor: currentTheme.bg,
        color: currentTheme.text,
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      <style jsx>{`
        .template7-theme-switcher {
          position: relative;
        }
        
        .template7-theme-menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          right: 0;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          border: 1px solid;
          padding: 0.5rem;
          min-width: 180px;
          z-index: 1000;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .template7-theme-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 0.25rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .template7-theme-option:hover {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .template7-theme-option.active {
          background: rgba(0, 0, 0, 0.08);
        }
        
        .template7-theme-preview {
          width: 2rem;
          height: 2rem;
          border-radius: 0.25rem;
          border: 1px solid;
        }
      `}</style>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=Inter:wght@300;400;500;600&display=swap');
        
        .font-playfair { font-family: 'Playfair Display', serif; }
        .font-inter { font-family: 'Inter', sans-serif; }
        
        .border-thin { border-width: 1px; }
        
        .tracking-wide-custom { letter-spacing: 0.15em; }
        
        .hover-underline {
          position: relative;
          display: inline-block;
        }
        
        .hover-underline::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -2px;
          left: 0;
          background-color: currentColor;
          transition: width 0.3s ease;
        }
        
        .hover-underline:hover::after {
          width: 100%;
        }
        
        .prose-minimal h2 {
          font-family: 'Playfair Display', serif;
          font-size: 1.75rem;
          font-weight: 700;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }
        
        .prose-minimal h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }
        
        .prose-minimal p {
          font-family: 'Inter', sans-serif;
          font-size: 1.0625rem;
          line-height: 1.75;
          margin-bottom: 1.25rem;
        }
        
        .prose-minimal blockquote {
          border-left: 3px solid;
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
        }
        
        .prose-minimal ul, .prose-minimal ol {
          padding-left: 1.5rem;
          margin-bottom: 1.5rem;
        }
        
        .prose-minimal li {
          font-family: 'Inter', sans-serif;
          font-size: 1.0625rem;
          line-height: 1.75;
          margin-bottom: 0.5rem;
        }
        
        .prose-minimal a {
          color: inherit;
          text-decoration: underline;
        }
        
        .prose-minimal code {
          background: rgba(0, 0, 0, 0.05);
          padding: 0.125rem 0.25rem;
          border-radius: 0.25rem;
          font-size: 0.9em;
        }
        
        .prose-minimal pre {
          background: rgba(0, 0, 0, 0.05);
          padding: 1rem;
          border-radius: 0.25rem;
          overflow-x: auto;
          margin: 1.5rem 0;
        }
        
        .prose-minimal pre code {
          background: transparent;
          padding: 0;
        }
        
        .prose-minimal img {
          width: 100%;
          margin: 2rem 0;
        }
        
        .arrow-down {
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(10px);
          }
        }
      `}</style>

      {/* Top Tagline with Theme Switcher */}
      <div 
        className="border-b py-6 px-6"
        style={{ borderColor: currentTheme.border }}
      >
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <p 
            className="text-center flex-1 text-xs md:text-sm tracking-wide-custom font-inter font-light uppercase"
            style={{ color: currentTheme.text }}
          >
            Everything is Personal. Including This Blog.
          </p>
          <div className="template7-theme-switcher" ref={themeMenuRef}>
            <button
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="flex items-center gap-2 px-3 py-1 border text-sm font-inter transition-colors"
              style={{
                borderColor: currentTheme.border,
                color: currentTheme.text,
                backgroundColor: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.muted
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              Theme
            </button>
            {showThemeMenu && (
              <div 
                className="template7-theme-menu"
                style={{
                  borderColor: currentTheme.border,
                  backgroundColor: currentTheme.bg,
                }}
              >
                {themes.map((theme) => (
                  <div
                    key={theme.name}
                    className={`template7-theme-option ${currentTheme.name === theme.name ? 'active' : ''}`}
                    onClick={() => {
                      setCurrentTheme(theme)
                      setShowThemeMenu(false)
                    }}
                    style={{ color: theme.text }}
                  >
                    <div
                      className="template7-theme-preview"
                      style={{
                        backgroundColor: theme.bg,
                        borderColor: theme.border,
                      }}
                    />
                    <span className="text-sm font-medium font-inter">{theme.name}</span>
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

      {/* Main Title */}
      <div className="py-12 md:py-16 px-6">
        <h1 
          className="text-center font-playfair text-6xl md:text-7xl lg:text-8xl font-bold"
          style={{ color: currentTheme.text }}
        >
          Train of Thought
        </h1>
      </div>

      {/* Category Navigation */}
      <div 
        className="border-b py-6 px-6"
        style={{ borderColor: currentTheme.border }}
      >
        <div className="max-w-5xl mx-auto flex flex-wrap gap-6 justify-center">
          {blog.tags && blog.tags.length > 0 ? (
            blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).map((tag: string, index: number) => (
              <a 
                key={index} 
                href="#" 
                className="font-inter text-sm hover-underline"
                style={{ color: currentTheme.text }}
              >
                {tag.trim()}
              </a>
            ))
          ) : (
            <>
              <a href="#" className="font-inter text-sm hover-underline" style={{ color: currentTheme.text }}>
                All Posts
              </a>
              <a href="#" className="font-inter text-sm hover-underline" style={{ color: currentTheme.text }}>
                Travel
              </a>
              <a href="#" className="font-inter text-sm hover-underline" style={{ color: currentTheme.text }}>
                My Top 5
              </a>
              <a href="#" className="font-inter text-sm hover-underline" style={{ color: currentTheme.text }}>
                Art & Culture
              </a>
            </>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 md:py-16">
        {/* Article Header */}
        <div 
          className="border p-8 md:p-12 mb-12"
          style={{ borderColor: currentTheme.border }}
        >
          <div 
            className="flex items-center gap-4 text-sm font-inter mb-6"
            style={{ color: `${currentTheme.text}99` }}
          >
            <span>{new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}</span>
            {blog.readTime && blog.readTime > 0 && (
              <>
                <span>•</span>
                <span>{blog.readTime} min read</span>
              </>
            )}
          </div>
          <h2 
            className="font-playfair text-4xl md:text-5xl font-bold mb-6 leading-tight"
            style={{ color: currentTheme.text }}
          >
            {blog.title}
          </h2>
        </div>

        {/* Article Content */}
        <style dangerouslySetInnerHTML={{ __html: `
          .prose-minimal {
            color: ${currentTheme.text};
          }
          .prose-minimal h2, .prose-minimal h3 {
            color: ${currentTheme.text};
          }
          .prose-minimal p {
            color: ${currentTheme.text}dd;
          }
          .prose-minimal blockquote {
            border-left-color: ${currentTheme.accent};
            color: ${currentTheme.text}aa;
          }
          .prose-minimal li {
            color: ${currentTheme.text}dd;
          }
          .prose-minimal a {
            color: ${currentTheme.text};
            text-decoration-color: ${currentTheme.accent};
          }
          .prose-minimal code {
            background: ${currentTheme.muted};
            color: ${currentTheme.text};
          }
          .prose-minimal pre {
            background: ${currentTheme.muted};
            border: 1px solid ${currentTheme.border}33;
          }
        `}} />
        <article className="prose-minimal" dangerouslySetInnerHTML={{ __html: blogContent }} />

        {/* Reference Links */}
        {blog.referenceLinks && blog.referenceLinks.length > 0 && (
          <section 
            className="mt-12 pt-8 border-t"
            style={{ borderColor: currentTheme.border }}
          >
            <h3 
              className="font-playfair text-2xl font-bold mb-4"
              style={{ color: currentTheme.text }}
            >
              References
            </h3>
            <ol className="list-decimal list-inside space-y-2 font-inter">
              {blog.referenceLinks.map((link: string, index: number) => (
                <li key={index}>
                  <a 
                    href={link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="transition-colors"
                    style={{ color: currentTheme.text }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '0.7'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '1'
                    }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Author Bio */}
        {blog.author && typeof blog.author === 'object' && (
          <div 
            className="mt-12 pt-8 border-t"
            style={{ borderColor: currentTheme.border }}
          >
            <div 
              className="text-xs uppercase tracking-widest font-inter font-semibold mb-2"
              style={{ color: `${currentTheme.text}99` }}
            >
              Written By
            </div>
            <div 
              className="font-playfair text-2xl font-bold mb-2"
              style={{ color: currentTheme.text }}
            >
              {blog.author.company && typeof blog.author.company === 'object' 
                ? blog.author.company.name 
                : blog.author.name || 'Anonymous'}
            </div>
            {blog.author.company && typeof blog.author.company === 'object' && blog.author.name && (
              <div 
                className="font-inter text-sm"
                style={{ color: `${currentTheme.text}99` }}
              >
                {blog.author.name}
              </div>
            )}
          </div>
        )}

        {/* Comments Section */}
        <div 
          className="mt-16 border p-8 md:p-12"
          style={{ borderColor: currentTheme.border }}
        >
          <h3 
            className="font-playfair text-3xl font-bold mb-6"
            style={{ color: currentTheme.text }}
          >
            Comments
          </h3>
          <div 
            className="border-t pt-6"
            style={{ borderColor: `${currentTheme.border}33` }}
          >
            <textarea
              placeholder="Write a comment..."
              className="w-full border p-4 font-inter text-base focus:outline-none transition-colors min-h-[100px]"
              style={{
                borderColor: `${currentTheme.border}66`,
                color: currentTheme.text,
                backgroundColor: currentTheme.bg,
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = currentTheme.border
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = `${currentTheme.border}66`
              }}
              onClick={() => setShowCommentBox(true)}
            />
            {showCommentBox && (
              <button 
                className="mt-4 px-8 py-3 font-inter text-sm transition-colors"
                style={{
                  backgroundColor: currentTheme.text,
                  color: currentTheme.bg,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.9'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1'
                }}
              >
                Post Comment
              </button>
            )}
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex justify-center my-16">
          <svg 
            className="w-12 h-12 arrow-down" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            style={{ color: currentTheme.text }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>

        {/* Contact CTA */}
        <div className="text-center mb-12">
          <h2 
            className="font-playfair text-4xl md:text-5xl font-bold mb-12"
            style={{ color: currentTheme.text }}
          >
            Drop Me a Line, Let Me Know What You Think
          </h2>

          <form className="max-w-2xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  type="text"
                  placeholder="First Name *"
                  className="w-full border-b py-3 px-2 font-inter text-base focus:outline-none transition-colors bg-transparent"
                  style={{
                    borderColor: `${currentTheme.border}66`,
                    color: currentTheme.text,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = currentTheme.border
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = `${currentTheme.border}66`
                  }}
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Last Name *"
                  className="w-full border-b py-3 px-2 font-inter text-base focus:outline-none transition-colors bg-transparent"
                  style={{
                    borderColor: `${currentTheme.border}66`,
                    color: currentTheme.text,
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = currentTheme.border
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = `${currentTheme.border}66`
                  }}
                />
              </div>
            </div>

            <div>
              <input
                type="email"
                placeholder="Email *"
                className="w-full border-b py-3 px-2 font-inter text-base focus:outline-none transition-colors bg-transparent"
                style={{
                  borderColor: `${currentTheme.border}66`,
                  color: currentTheme.text,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = currentTheme.border
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = `${currentTheme.border}66`
                }}
              />
            </div>

            <div>
              <textarea
                placeholder="Your Message"
                className="w-full border-b py-3 px-2 font-inter text-base focus:outline-none transition-colors bg-transparent min-h-[120px]"
                style={{
                  borderColor: `${currentTheme.border}66`,
                  color: currentTheme.text,
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = currentTheme.border
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = `${currentTheme.border}66`
                }}
              />
            </div>

            <button
              type="submit"
              className="px-12 py-4 font-inter text-base transition-colors"
              style={{
                backgroundColor: currentTheme.text,
                color: currentTheme.bg,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.9'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1'
              }}
            >
              Submit
            </button>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer 
        className="border-t mt-16"
        style={{ borderColor: currentTheme.border }}
      >
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p 
              className="font-inter text-sm"
              style={{ color: `${currentTheme.text}99` }}
            >
              © {currentYear} Train of Thought. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a 
                href="#" 
                className="font-inter text-sm hover-underline"
                style={{ color: currentTheme.text }}
              >
                Privacy Policy
              </a>
              <a 
                href="#" 
                className="font-inter text-sm hover-underline"
                style={{ color: currentTheme.text }}
              >
                Terms of Service
              </a>
              <a 
                href="#" 
                className="font-inter text-sm hover-underline"
                style={{ color: currentTheme.text }}
              >
                RSS Feed
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
