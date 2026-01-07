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

const ArrowRightIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
)

const QuoteIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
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

interface TemplateEditorialProps {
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
  cardBg: string
}

const themes: Theme[] = [
  {
    name: 'Classic',
    bg: '#fafaf9',
    text: '#1c1917',
    accent: '#292524',
    muted: '#f5f5f4',
    border: '#1c1917',
    cardBg: '#1c1917',
  },
  {
    name: 'Warm',
    bg: '#fef7ed',
    text: '#292524',
    accent: '#7c2d12',
    muted: '#fff7ed',
    border: '#292524',
    cardBg: '#7c2d12',
  },
  {
    name: 'Cool',
    bg: '#f8fafc',
    text: '#1e293b',
    accent: '#334155',
    muted: '#f1f5f9',
    border: '#1e293b',
    cardBg: '#334155',
  },
]

export default function TemplateEditorial({ blog, apiBaseUrl }: TemplateEditorialProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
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
        alert("Subscribed successfully!")
        setEmail("")
      }
    } catch (error) {
      alert("Failed to subscribe. Please try again.")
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

  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundColor: currentTheme.bg,
        color: currentTheme.text,
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      <style jsx global>{`
        .template5-theme-switcher {
          position: relative;
        }
        
        .template5-theme-menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          right: 0;
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(0, 0, 0, 0.1);
          padding: 0.5rem;
          min-width: 180px;
          z-index: 1000;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .template5-theme-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .template5-theme-option:hover {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .template5-theme-option.active {
          background: rgba(0, 0, 0, 0.08);
        }
        
        .template5-theme-preview {
          width: 2rem;
          height: 2rem;
          border-radius: 0.25rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
        }
      `}</style>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

        /* Editorial Styles */
        .editorial-title {
          font-family: 'Playfair Display', serif;
          font-weight: 800;
          letter-spacing: -0.04em;
          line-height: 0.95;
        }

        .editorial-serif {
          font-family: 'Playfair Display', serif;
        }

        .editorial-sans {
          font-family: 'Inter', sans-serif;
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #f5f5f4;
        }
        ::-webkit-scrollbar-thumb {
          background: #292524;
          border-radius: 5px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #1c1917;
        }

        /* Content Styles - Theme aware */
        .prose-editorial {
          max-width: none;
        }
        .prose-editorial p {
          margin-bottom: 1.75rem;
          font-size: 1.125rem;
          line-height: 1.8;
          font-family: 'Inter', sans-serif;
          font-weight: 400;
        }
        .prose-editorial h1 {
          font-family: 'Playfair Display', serif;
          font-size: 3.5rem;
          font-weight: 900;
          line-height: 1;
          margin-top: 4rem;
          margin-bottom: 2rem;
          letter-spacing: -0.04em;
        }
        .prose-editorial h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-top: 3.5rem;
          margin-bottom: 1.5rem;
          letter-spacing: -0.03em;
        }
        .prose-editorial h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.875rem;
          font-weight: 700;
          line-height: 1.2;
          margin-top: 2.5rem;
          margin-bottom: 1.25rem;
          letter-spacing: -0.02em;
        }
        .prose-editorial h4 {
          font-family: 'Inter', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          line-height: 1.4;
          margin-top: 2rem;
          margin-bottom: 1rem;
          letter-spacing: -0.01em;
          text-transform: uppercase;
        }
        .prose-editorial ul, .prose-editorial ol {
          margin-bottom: 1.75rem;
          padding-left: 2rem;
        }
        .prose-editorial li {
          margin-bottom: 0.75rem;
          font-size: 1.0625rem;
          line-height: 1.7;
        }
        .prose-editorial blockquote {
          border-left: 4px solid;
          padding-left: 2rem;
          margin: 3rem 0;
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-size: 1.5rem;
          line-height: 1.6;
          font-weight: 500;
        }
        .prose-editorial code {
          border: 1px solid;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.9em;
          font-family: 'Monaco', monospace;
        }
        .prose-editorial pre {
          padding: 2rem;
          border-radius: 0;
          overflow-x: auto;
          margin: 3rem 0;
        }
        .prose-editorial pre code {
          background: transparent;
          padding: 0;
          color: inherit;
          border: none;
        }
        .prose-editorial a {
          text-decoration: underline;
          text-decoration-thickness: 2px;
          text-underline-offset: 3px;
          font-weight: 500;
          transition: all 0.2s;
        }
        .prose-editorial a:hover {
          text-decoration-thickness: 3px;
        }
        .prose-editorial img {
          width: 100%;
          margin: 4rem 0;
        }
        .prose-editorial strong {
          font-weight: 700;
        }
        .prose-editorial em {
          font-style: italic;
        }

        /* Asymmetric Grid */
        .asymmetric-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 2rem;
        }

        @media (max-width: 768px) {
          .editorial-title {
            font-size: 3rem !important;
          }
          .prose-editorial h1 {
            font-size: 2.5rem;
          }
          .prose-editorial h2 {
            font-size: 2rem;
          }
          .prose-editorial blockquote {
            font-size: 1.25rem;
          }
        }
      `}</style>

      {/* Minimalist Header */}
      <header 
        className="border-b sticky top-0 z-50"
        style={{
          borderColor: currentTheme.border,
          backgroundColor: currentTheme.bg,
        }}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div>
              {blog.customHeader?.showLogo && blog.customHeader?.logoUrl ? (
                <a href="/">
                  <img src={blog.customHeader.logoUrl || "/placeholder.svg"} alt="Logo" className="h-8" />
                </a>
              ) : (
                <a 
                  href="/" 
                  className="text-2xl font-bold editorial-serif tracking-tight"
                  style={{ color: currentTheme.text }}
                >
                  EDITORIAL
                </a>
              )}
            </div>

            {/* Desktop Nav */}
            <div className="flex items-center gap-4">
              <div className="template5-theme-switcher" ref={themeMenuRef}>
                <button
                  onClick={() => setShowThemeMenu(!showThemeMenu)}
                  className="flex items-center gap-2 border-2 px-4 py-2 text-sm font-medium transition-colors editorial-sans uppercase tracking-wider"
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
                  <div className="template5-theme-menu">
                    {themes.map((theme) => (
                      <div
                        key={theme.name}
                        className={`template5-theme-option ${currentTheme.name === theme.name ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTheme(theme)
                          setShowThemeMenu(false)
                        }}
                        style={{ color: theme.text }}
                      >
                        <div
                          className="template5-theme-preview"
                          style={{
                            backgroundColor: theme.bg,
                            borderColor: theme.text,
                          }}
                        />
                        <span className="text-sm font-medium editorial-sans">{theme.name}</span>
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

            {/* Mobile Menu */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="md:hidden"
              style={{ color: currentTheme.text }}
            >
              {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
       
      </header>

      {/* Hero - Asymmetric Layout */}
      <section 
        className="border-b"
        style={{
          borderColor: currentTheme.border,
          backgroundColor: currentTheme.bg,
        }}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left - Large Title */}
            <div className="lg:col-span-8">
              {/* Category Badge */}
              {blog.tags && blog.tags.length > 0 && blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).length > 0 && (
                <div className="mb-8">
                  <span 
                    className="inline-block px-4 py-2 text-xs font-bold uppercase tracking-widest editorial-sans"
                    style={{
                      backgroundColor: currentTheme.cardBg,
                      color: currentTheme.bg,
                    }}
                  >
                    {blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0)[0]}
                  </span>
                </div>
              )}

              {/* Title */}
              <h1 
                className="editorial-title text-6xl sm:text-7xl lg:text-8xl xl:text-9xl mb-12"
                style={{ color: currentTheme.text }}
              >
                {blog.title}
              </h1>

              {/* Excerpt */}
              {blog.seoMeta?.description && (
                <p 
                  className="text-xl lg:text-2xl leading-relaxed editorial-sans font-light max-w-3xl"
                  style={{ color: `${currentTheme.text}99` }}
                >
                  {blog.seoMeta.description}
                </p>
              )}
            </div>

            {/* Right - Meta Info */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              {/* Author */}
              {blog.author && typeof blog.author === 'object' && (
                <div className="mb-12 lg:mb-0">
                  <div 
                    className="mb-3 text-xs uppercase tracking-widest editorial-sans font-semibold"
                    style={{ color: `${currentTheme.text}80` }}
                  >
                    Author
                  </div>
                  <div 
                    className="text-2xl editorial-serif font-semibold mb-2"
                    style={{ color: currentTheme.text }}
                  >
                    {blog.author.company && typeof blog.author.company === 'object' 
                      ? blog.author.company.name 
                      : blog.author.name || 'Anonymous'}
                  </div>
                  {blog.author.company && typeof blog.author.company === 'object' && blog.author.company.email && (
                    <div 
                      className="text-sm editorial-sans"
                      style={{ color: `${currentTheme.text}99` }}
                    >
                      {blog.author.company.email}
                    </div>
                  )}
                </div>
              )}

              {/* Meta */}
              <div className="space-y-6 editorial-sans">
                <div className="flex items-center gap-3" style={{ color: `${currentTheme.text}99` }}>
                  <span style={{ color: currentTheme.text }}>
                    <CalendarIcon className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-medium">
                    {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
                {blog.readTime && (
                  <div className="flex items-center gap-3" style={{ color: `${currentTheme.text}99` }}>
                    <span style={{ color: currentTheme.text }}>
                      <ClockIcon className="w-5 h-5" />
                    </span>
                    <span className="text-sm font-medium">{blog.readTime} min read</span>
                  </div>
                )}

                {/* Share */}
                <button
                  onClick={() => setIsShareOpen(!isShareOpen)}
                  className="flex items-center gap-3 transition-colors group"
                  style={{ color: currentTheme.text }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = '0.7'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = '1'
                  }}
                >
                  <ShareIcon className="w-5 h-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Share Modal */}
      {isShareOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: `${currentTheme.text}cc` }}
        >
          <div 
            className="max-w-md w-full p-8 relative"
            style={{ backgroundColor: currentTheme.bg }}
          >
            <button
              onClick={() => setIsShareOpen(false)}
              className="absolute top-4 right-4 transition-colors"
              style={{ color: currentTheme.text }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = '0.7'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = '1'
              }}
            >
              <CloseIcon />
            </button>
            <h3 
              className="text-2xl editorial-serif font-bold mb-6"
              style={{ color: currentTheme.text }}
            >
              Share Article
            </h3>
            <div className="flex gap-4">
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(blog.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 transition-colors editorial-sans font-medium"
                style={{
                  backgroundColor: currentTheme.cardBg,
                  color: currentTheme.bg,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.9'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1'
                }}
              >
                <TwitterIcon className="w-5 h-5" />
                Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 transition-colors editorial-sans font-medium"
                style={{
                  backgroundColor: currentTheme.cardBg,
                  color: currentTheme.bg,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '0.9'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '1'
                }}
              >
                <LinkedInIcon className="w-5 h-5" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Cover Image */}
      {blog.coverImageUrl && (
        <div className="border-b" style={{ borderColor: currentTheme.border }}>
          <div className="max-w-[1600px] mx-auto">
            <img
              src={blog.coverImageUrl || "/placeholder.svg"}
              alt={blog.title}
              className="w-full h-[400px] lg:h-[600px] object-cover"
            />
          </div>
        </div>
      )}

      {/* Main Content - Asymmetric Grid */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Sidebar - TOC */}
          {tocItems.length > 0 && (
            <aside className="lg:col-span-3 order-2 lg:order-1">
              <div className="lg:sticky lg:top-32">
                <div 
                  className="mb-6 text-xs uppercase tracking-widest editorial-sans font-semibold"
                  style={{ color: `${currentTheme.text}80` }}
                >
                  Table of Contents
                </div>
                <nav className="space-y-4">
                  {tocItems.length > 0 ? (
                    tocItems.map((item, index) => {
                      const id = item.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                      return (
                        <a
                          key={index}
                          href={`#${id}`}
                          className="block text-sm editorial-sans transition-colors font-semibold"
                          style={{ color: currentTheme.text }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.opacity = '0.7'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.opacity = '1'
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
            </aside>
          )}

          {/* Main Content */}
          <article
            className={`${tocItems.length > 0 ? "lg:col-span-9" : "lg:col-span-10 lg:col-start-2"} order-1 lg:order-2`}
          >
            {/* Dropcap First Letter */}
            <style dangerouslySetInnerHTML={{ __html: `
              .prose-editorial {
                color: ${currentTheme.text};
              }
              .prose-editorial p {
                color: ${currentTheme.text}cc;
              }
              .prose-editorial h1, .prose-editorial h2, .prose-editorial h3, .prose-editorial h4 {
                color: ${currentTheme.text};
              }
              .prose-editorial li {
                color: ${currentTheme.text}cc;
              }
              .prose-editorial blockquote {
                border-left-color: ${currentTheme.border};
                color: ${currentTheme.text};
              }
              .prose-editorial code {
                background: ${currentTheme.muted};
                border-color: ${currentTheme.border};
                color: ${currentTheme.text}99;
              }
              .prose-editorial pre {
                background: ${currentTheme.cardBg};
                color: ${currentTheme.bg};
              }
              .prose-editorial a {
                color: ${currentTheme.text};
              }
              .prose-editorial a:hover {
                color: ${currentTheme.text}dd;
              }
              .prose-editorial strong {
                color: ${currentTheme.text};
              }
            `}} />
            <div className="prose-editorial" dangerouslySetInnerHTML={{ __html: blogContent }} />

            {/* Reference Links */}
            {blog.referenceLinks && blog.referenceLinks.length > 0 && (
              <section 
                className="mt-16 pt-12 border-t-4"
                style={{ borderColor: currentTheme.border }}
              >
                <h2 
                  className="text-3xl editorial-serif font-bold mb-6"
                  style={{ color: currentTheme.text }}
                >
                  References
                </h2>
                <ol className="list-decimal list-inside space-y-2 editorial-sans">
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

            {/* Author Bio - Featured */}
            {blog.author && typeof blog.author === 'object' && (
              <div 
                className="mt-24 pt-12 border-t-4"
                style={{ borderColor: currentTheme.border }}
              >
                <div className="grid md:grid-cols-12 gap-8">
                  <div className="md:col-span-3">
                    <div 
                      className="w-full aspect-square flex items-center justify-center"
                      style={{ backgroundColor: currentTheme.muted }}
                    >
                      <span 
                        className="text-6xl editorial-serif font-bold"
                        style={{ color: currentTheme.text }}
                      >
                        {blog.author.company && typeof blog.author.company === 'object' 
                          ? (blog.author.company.name?.charAt(0) || 'C')
                          : (blog.author.name?.charAt(0) || 'A')}
                      </span>
                    </div>
                  </div>
                  <div className="md:col-span-9 flex flex-col justify-center">
                    <div 
                      className="text-xs uppercase tracking-widest editorial-sans font-semibold mb-4"
                      style={{ color: `${currentTheme.text}80` }}
                    >
                      Written By
                    </div>
                    <h3 
                      className="text-4xl editorial-serif font-bold mb-4"
                      style={{ color: currentTheme.text }}
                    >
                      {blog.author.company && typeof blog.author.company === 'object' 
                        ? blog.author.company.name 
                        : blog.author.name || 'Anonymous'}
                    </h3>
                    {blog.author.company && typeof blog.author.company === 'object' && blog.author.name && (
                      <p 
                        className="text-lg editorial-sans leading-relaxed mb-6"
                        style={{ color: `${currentTheme.text}99` }}
                      >
                        {blog.author.name}
                      </p>
                    )}
                    <div className="flex gap-4">
                      <a 
                        href="#" 
                        className="transition-colors"
                        style={{ color: currentTheme.text }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.opacity = '0.7'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.opacity = '1'
                        }}
                      >
                        <TwitterIcon className="w-6 h-6" />
                      </a>
                      <a 
                        href="#" 
                        className="transition-colors"
                        style={{ color: currentTheme.text }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.opacity = '0.7'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.opacity = '1'
                        }}
                      >
                        <LinkedInIcon className="w-6 h-6" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Newsletter - Bold CTA */}
            <div 
              className="mt-24 p-12 lg:p-16"
              style={{
                backgroundColor: currentTheme.cardBg,
                color: currentTheme.bg,
              }}
            >
              <div className="max-w-2xl">
                <h3 className="text-4xl lg:text-5xl editorial-serif font-bold mb-6 leading-tight">
                  Stay Updated with Our Latest Insights
                </h3>
                <p 
                  className="text-lg mb-8 editorial-sans leading-relaxed"
                  style={{ opacity: 0.9 }}
                >
                  Join our community of forward-thinking readers. Get exclusive content delivered straight to your
                  inbox.
                </p>
                <form onSubmit={handleEmailSignup} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="flex-1 px-6 py-4 border-2 focus:outline-none editorial-sans"
                    style={{
                      backgroundColor: currentTheme.bg,
                      color: currentTheme.text,
                      borderColor: currentTheme.bg,
                    }}
                  />
                  <button
                    type="submit"
                    className="px-8 py-4 font-bold uppercase tracking-wider transition-colors editorial-sans flex items-center justify-center gap-2 group"
                    style={{
                      backgroundColor: currentTheme.bg,
                      color: currentTheme.cardBg,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = '0.9'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = '1'
                    }}
                  >
                    Subscribe
                    <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Footer */}
      <footer 
        className="border-t-4"
        style={{
          borderColor: currentTheme.border,
          backgroundColor: currentTheme.cardBg,
          color: currentTheme.bg,
        }}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-2">
              {blog.customFooter?.logoUrl ? (
                <img src={blog.customFooter.logoUrl || "/placeholder.svg"} alt="Logo" className="h-10 mb-6" />
              ) : (
                <div className="text-4xl editorial-serif font-bold mb-6">EDITORIAL</div>
              )}
              <p 
                className="editorial-sans leading-relaxed max-w-md"
                style={{ opacity: 0.8 }}
              >
                Crafting compelling narratives and delivering thought-provoking content for the modern reader.
              </p>
            </div>

            {/* Quick Links */}
            
          </div>

          {/* Bottom Bar */}
          {/* <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 editorial-sans text-sm text-stone-500">
            <div>&copy; {new Date().getFullYear()} Editorial. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="/privacy" className="hover:text-stone-300 transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-stone-300 transition-colors">
                Terms of Service
              </a>
            </div>
          </div> */}
        </div>
      </footer>
    </div>
  )
}
