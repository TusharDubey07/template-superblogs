"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"

// Custom Icons - All inline SVG icons
const SearchIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
)

const BookmarkIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
    />
  </svg>
)

const ShareIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
    />
  </svg>
)

const CalendarIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
)

const ClockIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const TwitterIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const LinkedInIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const FacebookIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const MailIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const MenuIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
)

const CloseIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const ArrowUpIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
  </svg>
)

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

interface TemplateModernProps {
  blog: Blog
  apiBaseUrl: string
}

type Theme = {
  name: string
  bg: string
  text: string
  accent: string
  muted: string
  border: string
  gradientFrom: string
  gradientTo: string
}

const themes: Theme[] = [
  {
    name: 'Light',
    bg: '#ffffff',
    text: '#1e293b',
    accent: '#3b82f6',
    muted: '#f1f5f9',
    border: '#e2e8f0',
    gradientFrom: '#eff6ff',
    gradientTo: '#ffffff',
  },
  {
    name: 'Warm',
    bg: '#fef9f3',
    text: '#2d1810',
    accent: '#ea580c',
    muted: '#fff7ed',
    border: '#fed7aa',
    gradientFrom: '#fff7ed',
    gradientTo: '#fef9f3',
  },
  {
    name: 'Cool',
    bg: '#f0f4f8',
    text: '#1e293b',
    accent: '#0ea5e9',
    muted: '#e0f2fe',
    border: '#bae6fd',
    gradientFrom: '#e0f2fe',
    gradientTo: '#f0f4f8',
  },
]

export default function TemplateModern({ blog, apiBaseUrl }: TemplateModernProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [activeSection, setActiveSection] = useState("")
  const [isShareOpen, setIsShareOpen] = useState(false)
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

  const cleanApiUrl = apiBaseUrl.trim().replace(/\s+/g, "").replace(/\/$/, "")
  const cleanSlug = blog.slug.trim().replace(/\s+/g, "")

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch(`${cleanApiUrl}/api/v1/blogs/slug/${cleanSlug}/email-signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (response.ok) {
        alert("Thank you for subscribing!")
        setEmail("")
      }
    } catch (error) {
      alert("Something went wrong. Please try again.")
    }
  }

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

  const shareUrl = typeof window !== "undefined" ? window.location.href : ""
  const shareTitle = blog.title

  return (
    <div 
      className="min-h-screen"
      style={{
        background: `linear-gradient(to bottom right, ${currentTheme.gradientFrom}, ${currentTheme.bg}, ${currentTheme.gradientTo})`,
        color: currentTheme.text,
        transition: 'background 0.3s ease, color 0.3s ease',
      }}
    >
      <style jsx global>{`
        .template4-theme-switcher {
          position: relative;
        }
        
        .template4-theme-menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          right: 0;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 0, 0, 0.1);
          border-radius: 1rem;
          padding: 0.5rem;
          min-width: 180px;
          z-index: 1000;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .template4-theme-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .template4-theme-option:hover {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .template4-theme-option.active {
          background: rgba(0, 0, 0, 0.08);
        }
        
        .template4-theme-preview {
          width: 2rem;
          height: 2rem;
          border-radius: 0.5rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
        }
      `}</style>
      <style jsx global>{`
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }

        /* Content Styles - Theme aware */
        .prose-modern {
          max-width: none;
          line-height: 1.75;
        }
        .prose-modern p {
          margin-bottom: 1.5rem;
          font-size: 1.0625rem;
        }
        .prose-modern h1 {
          font-size: 2.25rem;
          font-weight: 800;
          line-height: 1.2;
          margin-top: 3rem;
          margin-bottom: 1.5rem;
          letter-spacing: -0.025em;
        }
        .prose-modern h2 {
          font-size: 1.875rem;
          font-weight: 700;
          line-height: 1.3;
          margin-top: 2.5rem;
          margin-bottom: 1.25rem;
          letter-spacing: -0.025em;
          padding-bottom: 0.5rem;
        }
        .prose-modern h3 {
          font-size: 1.5rem;
          font-weight: 600;
          line-height: 1.4;
          margin-top: 2rem;
          margin-bottom: 1rem;
        }
        .prose-modern h4 {
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.5;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        .prose-modern ul, .prose-modern ol {
          margin-bottom: 1.5rem;
          padding-left: 1.75rem;
        }
        .prose-modern li {
          margin-bottom: 0.5rem;
        }
        .prose-modern ul li {
          list-style-type: disc;
        }
        .prose-modern ol li {
          list-style-type: decimal;
        }
        .prose-modern blockquote {
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
          padding-top: 1rem;
          padding-bottom: 1rem;
          border-radius: 0 8px 8px 0;
        }
        .prose-modern code {
          padding: 0.2rem 0.4rem;
          border-radius: 0.25rem;
          font-size: 0.9em;
          font-family: 'Monaco', 'Courier New', monospace;
        }
        .prose-modern pre {
          padding: 1.5rem;
          border-radius: 12px;
          overflow-x: auto;
          margin: 2rem 0;
        }
        .prose-modern pre code {
          background: transparent;
          padding: 0;
          color: inherit;
          font-size: 0.9rem;
        }
        .prose-modern a {
          text-decoration: underline;
          text-underline-offset: 2px;
          transition: color 0.2s;
        }
        .prose-modern img {
          width: 100%;
          border-radius: 12px;
          margin: 2rem 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .prose-modern strong {
          font-weight: 600;
        }
        .prose-modern em {
          font-style: italic;
        }
      `}</style>

      {/* Fixed Navbar */}
      <nav 
        className="sticky top-0 z-50 backdrop-blur-lg border-b"
        style={{
          backgroundColor: `${currentTheme.bg}cc`,
          borderColor: currentTheme.border,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              {blog.customHeader?.showLogo && blog.customHeader?.logoUrl ? (
                <a href="/" className="flex items-center">
                  <img src={blog.customHeader.logoUrl || "/placeholder.svg"} alt="Logo" className="h-8 w-auto" />
                </a>
              ) : (
                <a
                  href="/"
                  className="text-xl font-bold"
                  style={{
                    background: `linear-gradient(to right, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ContentHub
                </a>
              )}
            </div>

            {/* Desktop Navigation */}
            <div className="flex items-center gap-4">
              <div className="template4-theme-switcher" ref={themeMenuRef}>
                <button
                  onClick={() => setShowThemeMenu(!showThemeMenu)}
                  className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: currentTheme.muted,
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  Theme
                </button>
                {showThemeMenu && (
                  <div className="template4-theme-menu">
                    {themes.map((theme) => (
                      <div
                        key={theme.name}
                        className={`template4-theme-option ${currentTheme.name === theme.name ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTheme(theme)
                          setShowThemeMenu(false)
                        }}
                        style={{ color: theme.text }}
                      >
                        <div
                          className="template4-theme-preview"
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
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{
                color: currentTheme.text,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.muted
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        
      </nav>

      {/* Hero Section */}
      <div 
        className="relative"
        style={{
          background: `linear-gradient(to bottom, ${currentTheme.gradientFrom}, ${currentTheme.bg})`,
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {/* Breadcrumb */}
          <div 
            className="flex items-center gap-2 text-sm mb-6"
            style={{ color: `${currentTheme.text}99` }}
          >
            <a href="/" className="transition-colors" style={{ color: currentTheme.accent }}>
              Home
            </a>
            <span>/</span>
            <a href="/blog" className="transition-colors" style={{ color: currentTheme.accent }}>
              Blog
            </a>
            <span>/</span>
            <span className="font-medium" style={{ color: currentTheme.text }}>Article</span>
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).slice(0, 3).map((tag: string, index: number) => (
                <span
                  key={index}
                  className="px-3 py-1 text-xs font-semibold rounded-full transition-colors cursor-pointer"
                  style={{
                    backgroundColor: `${currentTheme.accent}1a`,
                    color: currentTheme.accent,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = `${currentTheme.accent}2a`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = `${currentTheme.accent}1a`
                  }}
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight"
            style={{ color: currentTheme.text }}
          >
            {blog.title}
          </h1>

          {/* Meta Information */}
          <div 
            className="flex flex-wrap items-center gap-6 mb-8"
            style={{ color: `${currentTheme.text}99` }}
          >
            {/* Author */}
            {blog.author && typeof blog.author === 'object' && (
              <div className="flex items-center gap-3">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg"
                  style={{
                    background: `linear-gradient(to bottom right, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                  }}
                >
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
                    <div className="text-sm" style={{ color: `${currentTheme.text}80` }}>by {blog.author.name}</div>
                  )}
                </div>
              </div>
            )}

            {/* Divider */}
            <div className="hidden sm:block w-px h-8" style={{ backgroundColor: currentTheme.border }} />

            {/* Date & Read Time */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span style={{ color: `${currentTheme.text}80` }}>
                  <CalendarIcon />
                </span>
                <span className="text-sm">
                  {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              {blog.readTime && (
                <div className="flex items-center gap-2">
                  <span style={{ color: `${currentTheme.text}80` }}>
                    <ClockIcon />
                  </span>
                  <span className="text-sm">{blog.readTime} min read</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button 
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium"
              style={{
                backgroundColor: currentTheme.muted,
                color: currentTheme.text,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.border
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.muted
              }}
            >
              <BookmarkIcon className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={() => setIsShareOpen(!isShareOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium relative"
              style={{
                backgroundColor: currentTheme.muted,
                color: currentTheme.text,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.border
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.muted
              }}
            >
              <ShareIcon className="w-4 h-4" />
              Share
              {/* Share Dropdown */}
              {isShareOpen && (
                <div 
                  className="absolute top-full left-0 mt-2 rounded-lg shadow-xl border p-3 flex gap-2 z-10"
                  style={{
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                  }}
                >
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg transition-colors"
                    style={{ color: currentTheme.text }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = currentTheme.muted
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <TwitterIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg transition-colors"
                    style={{ color: currentTheme.text }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = currentTheme.muted
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <LinkedInIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg transition-colors"
                    style={{ color: currentTheme.text }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = currentTheme.muted
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Featured Image */}
      {blog.coverImageUrl && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-12">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={blog.coverImageUrl || "/placeholder.svg"}
              alt={blog.title}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sidebar - Table of Contents */}
          {tocItems.length > 0 && (
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24">
                <div 
                  className="rounded-2xl p-6 shadow-sm border"
                  style={{
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                  }}
                >
                  <h3 
                    className="text-sm font-bold mb-4 uppercase tracking-wide"
                    style={{ color: currentTheme.text }}
                  >
                    Table of Contents
                  </h3>
                  <nav className="space-y-2">
                    {tocItems.length > 0 ? (
                      tocItems.map((item, index) => {
                        const id = item.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                        return (
                          <a
                            key={index}
                            href={`#${id}`}
                            className="block text-sm transition-colors font-medium"
                            style={{ color: `${currentTheme.text}cc` }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.color = currentTheme.accent
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.color = `${currentTheme.text}cc`
                            }}
                          >
                            {item}
                          </a>
                        );
                      })
                    ) : (
                      <p className="text-sm" style={{ color: `${currentTheme.text}99` }}>No table of contents available</p>
                    )}
                  </nav>
                </div>
              </div>
            </aside>
          )}

          {/* Main Article */}
          <main className={tocItems.length > 0 ? "lg:col-span-6" : "lg:col-span-9"}>
            <article 
              className="rounded-2xl shadow-sm border p-8 lg:p-12"
              style={{
                backgroundColor: currentTheme.bg,
                borderColor: currentTheme.border,
              }}
            >
              <style dangerouslySetInnerHTML={{ __html: `
                .prose-modern {
                  color: ${currentTheme.text};
                }
                .prose-modern p {
                  color: ${currentTheme.text}cc;
                }
                .prose-modern h1, .prose-modern h2, .prose-modern h3, .prose-modern h4 {
                  color: ${currentTheme.text};
                }
                .prose-modern h2 {
                  border-bottom-color: ${currentTheme.border};
                }
                .prose-modern li {
                  color: ${currentTheme.text}cc;
                }
                .prose-modern blockquote {
                  border-left-color: ${currentTheme.accent};
                  color: ${currentTheme.text}99;
                  background: ${currentTheme.muted};
                }
                .prose-modern code {
                  background: ${currentTheme.muted};
                  color: ${currentTheme.accent};
                }
                .prose-modern pre {
                  background: ${currentTheme.text};
                  color: ${currentTheme.bg};
                  border-color: ${currentTheme.border};
                }
                .prose-modern a {
                  color: ${currentTheme.accent};
                }
                .prose-modern a:hover {
                  color: ${currentTheme.accent}dd;
                }
                .prose-modern strong {
                  color: ${currentTheme.text};
                }
              `}} />
              <div className="prose-modern" dangerouslySetInnerHTML={{ __html: blogContent }} />

              {/* References */}
              {blog.referenceLinks && blog.referenceLinks.length > 0 && (
                <section 
                  className="mt-12 pt-8 border-t"
                  style={{ borderColor: currentTheme.border }}
                >
                  <h2 
                    className="text-2xl font-bold mb-4"
                    style={{ color: currentTheme.text }}
                  >
                    References
                  </h2>
                  <ol className="space-y-2">
                    {blog.referenceLinks.map((link: string, index: number) => (
                      <li key={index} className="text-sm">
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline break-all"
                          style={{ color: currentTheme.accent }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.opacity = '0.8'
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

              {/* Tags */}
              {blog.tags && blog.tags.length > 0 && blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).length > 0 && (
                <div 
                  className="mt-12 pt-8 border-t"
                  style={{ borderColor: currentTheme.border }}
                >
                  <h3 
                    className="text-lg font-bold mb-4"
                    style={{ color: currentTheme.text }}
                  >
                    Related Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="px-4 py-2 text-sm font-medium rounded-full transition-colors cursor-pointer"
                        style={{
                          backgroundColor: currentTheme.muted,
                          color: currentTheme.text,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = currentTheme.border
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = currentTheme.muted
                        }}
                      >
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </main>

          {/* Right Sidebar - Newsletter */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24 space-y-6">
              {/* Newsletter Card */}
              <div 
                className="rounded-2xl p-6 shadow-xl"
                style={{
                  background: `linear-gradient(to bottom right, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                  color: currentTheme.bg,
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm"
                    style={{ backgroundColor: `${currentTheme.bg}33` }}
                  >
                    <MailIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Stay Updated</h3>
                    <p className="text-sm" style={{ opacity: 0.9 }}>Join our newsletter</p>
                  </div>
                </div>
                <p className="text-sm mb-4" style={{ opacity: 0.9 }}>
                  Get the latest articles and insights delivered straight to your inbox.
                </p>
                <form onSubmit={handleEmailSignup} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg backdrop-blur-sm border focus:outline-none focus:ring-2"
                    style={{
                      backgroundColor: `${currentTheme.bg}33`,
                      borderColor: `${currentTheme.bg}50`,
                      color: currentTheme.bg,
                    }}
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-3 rounded-lg font-semibold transition-colors"
                    style={{
                      backgroundColor: currentTheme.bg,
                      color: currentTheme.accent,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '1'
                    }}
                  >
                    Subscribe Now
                  </button>
                </form>
                <p className="text-xs mt-3 text-center" style={{ opacity: 0.8 }}>No spam. Unsubscribe anytime.</p>
              </div>

              {/* Author Card */}
              {blog.author && typeof blog.author === 'object' && (
                <div 
                  className="rounded-2xl p-6 shadow-sm border"
                  style={{
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                  }}
                >
                  <h3 
                    className="text-sm font-bold mb-4 uppercase tracking-wide"
                    style={{ color: currentTheme.text }}
                  >
                    About the Author
                  </h3>
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg flex-shrink-0"
                      style={{
                        background: `linear-gradient(to bottom right, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                      }}
                    >
                      {blog.author.company && typeof blog.author.company === 'object' 
                        ? (blog.author.company.name?.charAt(0) || 'C')
                        : (blog.author.name?.charAt(0) || 'A')}
                    </div>
                    <div>
                      <h4 
                        className="font-bold mb-1"
                        style={{ color: currentTheme.text }}
                      >
                        {blog.author.company && typeof blog.author.company === 'object' 
                          ? blog.author.company.name 
                          : blog.author.name || 'Anonymous'}
                      </h4>
                      {blog.author.company && typeof blog.author.company === 'object' && blog.author.name && (
                        <p 
                          className="text-sm mb-2"
                          style={{ color: `${currentTheme.text}99` }}
                        >
                          Written by {blog.author.name}
                        </p>
                      )}
                      <p 
                        className="text-sm"
                        style={{ color: `${currentTheme.text}99` }}
                      >
                        Passionate about sharing knowledge and insights.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer 
        className="mt-20"
        style={{
          backgroundColor: currentTheme.text,
          color: currentTheme.bg,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              {blog.customFooter?.logoUrl || blog.customHeader?.logoUrl ? (
                <img
                  src={blog.customFooter?.logoUrl || blog.customHeader?.logoUrl}
                  alt="Logo"
                  className="h-8 w-auto mb-4"
                />
              ) : (
                <div 
                  className="text-2xl font-bold mb-4"
                  style={{
                    background: `linear-gradient(to right, ${currentTheme.accent}, ${currentTheme.accent}dd)`,
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ContentHub
                </div>
              )}
              <p className="text-sm max-w-md" style={{ opacity: 0.8 }}>
                Your trusted source for quality content, insights, and stories that matter.
              </p>
            </div>

            {/* Quick Links */}
           

            
          </div>

          {/* Bottom Bar */}
          <div 
            className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center gap-4"
            style={{ borderColor: `${currentTheme.bg}33` }}
          >
            <p className="text-sm" style={{ opacity: 0.7 }}>© {new Date().getFullYear()} ContentHub. All rights reserved.</p>
            
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full shadow-lg transition-all hover:scale-110 flex items-center justify-center z-40"
        style={{
          backgroundColor: currentTheme.accent,
          color: currentTheme.bg,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.9'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '1'
        }}
        aria-label="Scroll to top"
      >
        <ArrowUpIcon className="w-5 h-5" />
      </button>
    </div>
  )
}
