"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"

type Theme = {
  name: string
  bg: string
  text: string
  accent: string
  navBg: string
  navBorder: string
  muted: string
  border: string
}

// Custom SVG Icons
const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
)

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
)

const MailIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const YoutubeIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
)

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
)

const FacebookIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const BookmarkIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
    />
  </svg>
)

const ShareIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
    />
  </svg>
)

const TwitterIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const LinkedInIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const ClockIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const CalendarIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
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

interface Template8Props {
  blog: Blog
  apiBaseUrl: string
}

const themes: Theme[] = [
  {
    name: 'Classic',
    bg: '#ffffff',
    text: '#1a2942',
    accent: '#4353ff',
    navBg: '#4353ff',
    navBorder: '#3543dd',
    muted: '#f3f4f6',
    border: '#e5e7eb',
  },
  {
    name: 'Ocean',
    bg: '#f0f9ff',
    text: '#0c4a6e',
    accent: '#0284c7',
    navBg: '#0284c7',
    navBorder: '#0369a1',
    muted: '#e0f2fe',
    border: '#bae6fd',
  },
  {
    name: 'Forest',
    bg: '#f0fdf4',
    text: '#14532d',
    accent: '#16a34a',
    navBg: '#16a34a',
    navBorder: '#15803d',
    muted: '#dcfce7',
    border: '#bbf7d0',
  },
]

export default function TemplateTheHours({ blog, apiBaseUrl }: Template8Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0])
  const [showThemeMenu, setShowThemeMenu] = useState(false)
  const [shareUrl, setShareUrl] = useState("")
  const themeMenuRef = useRef<HTMLDivElement>(null)

  // Fix hydration issue - set shareUrl on client side only
  useEffect(() => {
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href)
    }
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

  const cleanApiUrl = (apiBaseUrl || "").trim().replace(/\s+/g, "").replace(/\/$/, "")
  const cleanSlug = (blog?.slug || "").trim().replace(/\s+/g, "")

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
        setIsNewsletterOpen(false)
      }
    } catch (error) {
      alert("Failed to subscribe. Please try again.")
    }
  }

  const shareTitle = blog.title || "Check out this article"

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

  const extractHeadings = (html: string) => {
    const headings: Array<{ id: string; text: string; level: number }> = []
    const regex = /<h([2-3])\s+id="([^"]*)"[^>]*>(.*?)<\/h\1>/gi
    let match

    while ((match = regex.exec(html)) !== null) {
      headings.push({
        level: Number.parseInt(match[1]),
        id: match[2],
        text: match[3].replace(/<[^>]*>/g, ""),
      })
    }

    return headings
  }

  const tocItems = extractHeadings(blogContent)

  return (
    <div className="min-h-screen bg-stone-50">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        .prose-dianna {
          font-family: 'Inter', sans-serif;
          color: #292524;
          line-height: 1.8;
        }

        .prose-dianna p {
          margin-bottom: 1.5rem;
          font-size: 1.0625rem;
          color: #57534e;
        }

        .prose-dianna h2 {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 600;
          color: #1c1917;
          margin-top: 3rem;
          margin-bottom: 1.25rem;
          line-height: 1.3;
        }

        .prose-dianna h3 {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: #292524;
          margin-top: 2.5rem;
          margin-bottom: 1rem;
          line-height: 1.4;
        }

        .prose-dianna h4 {
          font-family: 'Inter', sans-serif;
          font-size: 1.25rem;
          font-weight: 600;
          color: #292524;
          margin-top: 2rem;
          margin-bottom: 0.75rem;
        }

        .prose-dianna ul, .prose-dianna ol {
          margin-bottom: 1.5rem;
          padding-left: 1.5rem;
        }

        .prose-dianna li {
          margin-bottom: 0.5rem;
          color: #57534e;
        }

        .prose-dianna blockquote {
          border-left: 4px solid #c89b8e;
          padding-left: 1.5rem;
          margin: 2rem 0;
          font-style: italic;
          color: #78716c;
          font-size: 1.125rem;
        }

        .prose-dianna a {
          color: #c89b8e;
          text-decoration: underline;
          text-decoration-thickness: 1px;
          text-underline-offset: 2px;
          transition: color 0.2s;
        }

        .prose-dianna a:hover {
          color: #a67866;
        }

        .prose-dianna img {
          border-radius: 0.5rem;
          margin: 2rem 0;
          width: 100%;
          height: auto;
        }

        .prose-dianna code {
          background-color: #fef3c7;
          padding: 0.2rem 0.4rem;
          border-radius: 0.25rem;
          font-size: 0.9em;
          color: #92400e;
        }

        .prose-dianna pre {
          background-color: #292524;
          color: #fafaf9;
          padding: 1.5rem;
          border-radius: 0.5rem;
          overflow-x: auto;
          margin: 2rem 0;
        }

        .prose-dianna pre code {
          background-color: transparent;
          padding: 0;
          color: #fafaf9;
        }

        .prose-dianna strong {
          font-weight: 600;
          color: #292524;
        }
      `,
        }}
      />

      <div
        className="min-h-screen transition-colors duration-300"
        style={{
          backgroundColor: currentTheme.bg,
          color: currentTheme.text,
        }}
      >
      {/* Navigation */}
      <nav
        className="sticky top-0 z-50 border-b-4"
        style={{
          backgroundColor: currentTheme.navBg,
          borderColor: currentTheme.navBorder,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              {blog.customHeader?.showLogo && blog.customHeader?.logoUrl ? (
                <a href="/" className="flex items-center">
                  <img src={blog.customHeader.logoUrl || "/placeholder.svg"} alt="Logo" className="h-10 w-auto" />
                </a>
              ) : (
                <a
                  href="/"
                  className="text-2xl font-bold text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  TheHours
                </a>
              )}
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              <a
                href="/"
                className="text-white hover:opacity-80 transition-opacity font-medium text-sm tracking-wide uppercase"
              >
                Home
              </a>
              <a
                href="/about"
                className="text-white hover:opacity-80 transition-opacity font-medium text-sm tracking-wide uppercase"
              >
                About
              </a>
              <a
                href="/reviews"
                className="text-white hover:opacity-80 transition-opacity font-medium text-sm tracking-wide uppercase"
              >
                Reviews
              </a>
              <a
                href="/videos"
                className="text-white hover:opacity-80 transition-opacity font-medium text-sm tracking-wide uppercase"
              >
                Videos
              </a>
              <a
                href="/contact"
                className="text-white hover:opacity-80 transition-opacity font-medium text-sm tracking-wide uppercase"
              >
                Contact
              </a>
            </div>

            {/* Right Side */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-4">
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-80 transition-opacity"
                >
                  <YoutubeIcon />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-80 transition-opacity"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-80 transition-opacity"
                >
                  <FacebookIcon />
                </a>
              </div>
              
              {/* Theme Switcher */}
              <div className="relative" ref={themeMenuRef}>
                <button
                  onClick={() => setShowThemeMenu(!showThemeMenu)}
                  className="px-4 py-2 border-2 rounded text-sm font-medium transition-colors flex items-center gap-2"
                  style={{
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                    backgroundColor: currentTheme.bg,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = currentTheme.muted
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = currentTheme.bg
                  }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  Theme
                </button>
                {showThemeMenu && (
                  <div
                    className="absolute top-full right-0 mt-2 bg-white border-2 rounded shadow-lg z-50 min-w-[180px]"
                    style={{
                      borderColor: currentTheme.border,
                      backgroundColor: currentTheme.bg,
                    }}
                  >
                    {themes.map((theme) => (
                      <button
                        key={theme.name}
                        onClick={() => {
                          setCurrentTheme(theme)
                          setShowThemeMenu(false)
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors flex items-center gap-3"
                        style={{
                          color: theme.text,
                          backgroundColor: currentTheme.name === theme.name ? theme.muted : 'transparent',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = theme.muted
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = currentTheme.name === theme.name ? theme.muted : 'transparent'
                        }}
                      >
                        <div
                          className="w-6 h-6 rounded border-2"
                          style={{
                            backgroundColor: theme.navBg,
                            borderColor: theme.text,
                          }}
                        />
                        <span className="text-sm font-medium">{theme.name}</span>
                        {currentTheme.name === theme.name && (
                          <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => setIsNewsletterOpen(true)}
                className="px-6 py-2.5 border-2 transition-all font-medium text-sm tracking-wide uppercase"
                style={{
                  borderColor: currentTheme.accent,
                  color: currentTheme.accent,
                  backgroundColor: currentTheme.bg,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = currentTheme.accent
                  e.currentTarget.style.color = currentTheme.bg
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = currentTheme.bg
                  e.currentTarget.style.color = currentTheme.accent
                }}
              >
                LET'S TALK
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-white">
              {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-white">
            <div className="px-6 py-6 space-y-4">
              <a
                href="/"
                className="block text-stone-700 hover:text-stone-900 font-medium text-sm tracking-wide uppercase"
              >
                Home
              </a>
              <a
                href="/about"
                className="block text-stone-700 hover:text-stone-900 font-medium text-sm tracking-wide uppercase"
              >
                About
              </a>
              <a
                href="/reviews"
                className="block text-stone-700 hover:text-stone-900 font-medium text-sm tracking-wide uppercase"
              >
                Reviews
              </a>
              <a
                href="/videos"
                className="block text-stone-700 hover:text-stone-900 font-medium text-sm tracking-wide uppercase"
              >
                Videos
              </a>
              <a
                href="/contact"
                className="block text-stone-700 hover:text-stone-900 font-medium text-sm tracking-wide uppercase"
              >
                Contact
              </a>
              
              {/* Theme Switcher - Mobile */}
              <div className="pt-4 border-t border-stone-200">
                <div className="relative" ref={themeMenuRef}>
                  <button
                    onClick={() => setShowThemeMenu(!showThemeMenu)}
                    className="w-full px-4 py-2 border-2 rounded text-sm font-medium transition-colors flex items-center justify-between"
                    style={{
                      borderColor: currentTheme.border,
                      color: currentTheme.text,
                      backgroundColor: currentTheme.bg,
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                      </svg>
                      <span>Theme: {currentTheme.name}</span>
                    </div>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {showThemeMenu && (
                    <div
                      className="absolute top-full left-0 right-0 mt-2 bg-white border-2 rounded shadow-lg z-50"
                      style={{
                        borderColor: currentTheme.border,
                        backgroundColor: currentTheme.bg,
                      }}
                    >
                      {themes.map((theme) => (
                        <button
                          key={theme.name}
                          onClick={() => {
                            setCurrentTheme(theme)
                            setShowThemeMenu(false)
                          }}
                          className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors flex items-center gap-3"
                          style={{
                            color: theme.text,
                            backgroundColor: currentTheme.name === theme.name ? theme.muted : 'transparent',
                          }}
                        >
                          <div
                            className="w-6 h-6 rounded border-2"
                            style={{
                              backgroundColor: theme.navBg,
                              borderColor: theme.text,
                            }}
                          />
                          <span className="text-sm font-medium">{theme.name}</span>
                          {currentTheme.name === theme.name && (
                            <svg className="w-4 h-4 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-stone-600">
                  <YoutubeIcon />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-stone-600">
                  <InstagramIcon />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-stone-600">
                  <FacebookIcon />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section with Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[60vh]">
        {/* Left Side - Content */}
        <div className="bg-stone-50 px-6 lg:px-16 py-16 lg:py-24 flex flex-col justify-center">
          <div className="max-w-xl">
            <p
              className="text-xs tracking-widest uppercase text-stone-500 mb-6"
              style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.2em" }}
            >
              WELCOME
            </p>

            <h1
              className="text-5xl lg:text-6xl font-bold mb-6"
              style={{ fontFamily: "'Playfair Display', serif", color: "#1c1917", lineHeight: "1.1" }}
            >
              {blog.title}
            </h1>

            <p className="text-lg text-stone-600 mb-6" style={{ fontFamily: "'Inter', sans-serif", lineHeight: "1.7" }}>
              {blog.seoMeta?.description || "Food Critic / Influencer / Blogger"}
            </p>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-stone-500 mb-8">
              {blog.author?.name && <span className="font-medium text-stone-700">{blog.author.name}</span>}
              {blog.publishedAt && (
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4" />
                  <time>
                    {new Date(blog.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </div>
              )}
              {blog.readTime && (
                <div className="flex items-center gap-2">
                  <ClockIcon className="w-4 h-4" />
                  <span>{blog.readTime} min read</span>
                </div>
              )}
            </div>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {blog.tags.slice(0, 3).map((tag, index) => (
                  <span
                    key={index}
                    className="px-4 py-1.5 text-xs font-medium tracking-wider uppercase border border-stone-300 text-stone-700 hover:bg-stone-100 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sidebar - TOC */}
          {tocItems.length > 0 && (
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-32">
                <h3
                  className="text-xs tracking-widest uppercase text-stone-500 mb-6"
                  style={{ letterSpacing: "0.15em" }}
                >
                  Table of Contents
                </h3>
                <nav className="space-y-3">
                  {tocItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`block text-sm transition-colors hover:text-stone-900 ${
                        item.level === 2 ? "font-medium text-stone-700" : "pl-4 text-stone-600"
                      }`}
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}

          {/* Main Article */}
          <main className={tocItems.length > 0 ? "lg:col-span-6" : "lg:col-span-9"}>
            <article className="bg-white p-8 lg:p-12">
              <div className="prose-dianna" dangerouslySetInnerHTML={{ __html: blogContent }} />

              {/* References */}
              {blog.referenceLinks && blog.referenceLinks.length > 0 && (
                <section className="mt-16 pt-12 border-t border-stone-200">
                  <h2
                    className="text-2xl font-bold mb-6"
                    style={{ fontFamily: "'Playfair Display', serif", color: "#1c1917" }}
                  >
                    References
                  </h2>
                  <ol className="space-y-3">
                    {blog.referenceLinks.map((link: string, index: number) => (
                      <li key={index} className="text-sm text-stone-600">
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-rose-800 hover:text-rose-900 break-all"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {/* Share Buttons */}
              <div className="mt-16 pt-12 border-t border-stone-200">
                <h3
                  className="text-xs tracking-widest uppercase text-stone-500 mb-6"
                  style={{ letterSpacing: "0.15em" }}
                >
                  Share This Article
                </h3>
                <div className="flex gap-4">
                  <a
                    href={shareUrl ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}` : '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border border-stone-300 hover:bg-stone-100 transition-colors"
                    style={{ color: "#57534e" }}
                    onClick={(e) => {
                      if (!shareUrl) {
                        e.preventDefault()
                        const url = typeof window !== 'undefined' ? window.location.href : ''
                        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(url)}`, '_blank')
                      }
                    }}
                  >
                    <TwitterIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={shareUrl ? `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}` : '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border border-stone-300 hover:bg-stone-100 transition-colors"
                    style={{ color: "#57534e" }}
                    onClick={(e) => {
                      if (!shareUrl) {
                        e.preventDefault()
                        const url = typeof window !== 'undefined' ? window.location.href : ''
                        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank')
                      }
                    }}
                  >
                    <FacebookIcon className="w-5 h-5" />
                  </a>
                  <a
                    href={shareUrl ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}` : '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border border-stone-300 hover:bg-stone-100 transition-colors"
                    style={{ color: "#57534e" }}
                    onClick={(e) => {
                      if (!shareUrl) {
                        e.preventDefault()
                        const url = typeof window !== 'undefined' ? window.location.href : ''
                        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
                      }
                    }}
                  >
                    <LinkedInIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </article>
          </main>

          {/* Right Sidebar - Author */}
          <aside className="lg:col-span-3">
            <div className="sticky top-32 space-y-8">
              {/* Author Card */}
              <div className="bg-white p-8 border border-stone-200">
                <div className="w-24 h-24 rounded-full bg-stone-200 mx-auto mb-6 overflow-hidden">
                  <img src="/professional-portrait.png" alt="Author" className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-center mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {blog.author?.name || "Dianna Adams"}
                </h3>
                <p className="text-sm text-center text-stone-600 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Food Critic / Influencer / Blogger
                </p>
                <p
                  className="text-sm text-stone-600 text-center leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Passionate about discovering culinary experiences and sharing authentic reviews with food lovers
                  worldwide.
                </p>
              </div>

              {/* Newsletter Card */}
              <div className="bg-white p-8 border border-stone-200">
                <h3 className="text-lg font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Stay Updated
                </h3>
                <p className="text-sm text-stone-600 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Get the latest reviews and culinary insights delivered to your inbox.
                </p>
                <button
                  onClick={() => setIsNewsletterOpen(true)}
                  className="w-full px-6 py-3 border-2 border-stone-700 text-stone-700 hover:bg-stone-700 hover:text-white transition-all font-medium text-sm tracking-wide uppercase"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Newsletter CTA Section */}
      <div className="py-24" style={{ backgroundColor: "#c89b8e" }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif", lineHeight: "1.2" }}
          >
            Invite me to your restaurant.
            <br />
            Get exposure of millions food lovers.
          </h2>
          <p
            className="text-lg text-stone-100 mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", lineHeight: "1.7" }}
          >
            Connect with a passionate community of food enthusiasts. Share your culinary story and reach audiences who
            truly appreciate exceptional dining experiences.
          </p>
          <button
            onClick={() => setIsNewsletterOpen(true)}
            className="px-10 py-4 bg-white text-stone-900 hover:bg-stone-100 transition-colors font-medium text-sm tracking-wide uppercase"
          >
            LET'S TALK
          </button>
        </div>
      </div>

      {/* Comments Section */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="border border-stone-200 p-8 lg:p-12 bg-white">
          <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
            Comments
          </h2>
          <div className="border border-stone-300 p-6 mb-8">
            <textarea
              placeholder="Write a comment..."
              className="w-full min-h-[120px] resize-none outline-none text-stone-700"
              style={{ fontFamily: "'Inter', sans-serif" }}
            />
          </div>
          <button className="px-8 py-3 bg-stone-900 text-white hover:bg-stone-800 transition-colors font-medium text-sm tracking-wide uppercase">
            Post Comment
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-stone-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Newsletter Signup */}
            <div>
              <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Subscribe to Our Newsletter
              </h3>
              <p className="text-stone-400 mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
                Enter your email here *
              </p>
              <form onSubmit={handleEmailSignup} className="flex gap-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="flex-1 px-6 py-3 bg-transparent border-b-2 border-stone-600 focus:border-white outline-none transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                <button
                  type="submit"
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white transition-colors font-medium text-sm tracking-wide uppercase"
                >
                  Subscribe
                </button>
              </form>
              <div className="flex items-center gap-3 mt-6">
                <input type="checkbox" id="newsletter-consent" className="w-4 h-4" />
                <label
                  htmlFor="newsletter-consent"
                  className="text-sm text-stone-400"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Yes, subscribe me to your newsletter. *
                </label>
              </div>
              <div className="flex gap-6 mt-8">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-stone-300 transition-colors"
                >
                  <FacebookIcon className="w-6 h-6" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-stone-300 transition-colors"
                >
                  <TwitterIcon className="w-6 h-6" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-stone-300 transition-colors"
                >
                  <YoutubeIcon className="w-6 h-6" />
                </a>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col md:items-end">
              <nav className="space-y-4">
                <a
                  href="/"
                  className="block text-lg font-medium hover:text-stone-300 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Home
                </a>
                <a
                  href="/about"
                  className="block text-lg font-medium hover:text-stone-300 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  About
                </a>
                <a
                  href="/reviews"
                  className="block text-lg font-medium hover:text-stone-300 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  All News
                </a>
                <a
                  href="/contact"
                  className="block text-lg font-medium hover:text-stone-300 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Contact
                </a>
                <a
                  href="/advertise"
                  className="block text-lg font-medium hover:text-stone-300 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Advertise
                </a>
              </nav>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-stone-400" style={{ fontFamily: "'Inter', sans-serif" }}>
              © 2025 by Food Blogger & Influencer
            </p>
            <p className="text-sm text-stone-400" style={{ fontFamily: "'Inter', sans-serif" }}>
              Powered by Food Blogger & Influencer
            </p>
          </div>
        </div>
      </footer>

      {/* Newsletter Modal */}
      {isNewsletterOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsNewsletterOpen(false)}
        >
          <div
            className="bg-white max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left - Image */}
            <div className="hidden md:block">
              <img src="/wine-dining-lifestyle-elegant.jpg" alt="Newsletter" className="w-full h-full object-cover" />
            </div>

            {/* Right - Form */}
            <div className="p-12 flex flex-col justify-center">
              <button
                onClick={() => setIsNewsletterOpen(false)}
                className="absolute top-6 right-6 text-stone-600 hover:text-stone-900"
              >
                <CloseIcon />
              </button>

              <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Join Mailing List
              </h2>
              <p className="text-stone-600 mb-8" style={{ fontFamily: "'Inter', sans-serif", lineHeight: "1.7" }}>
                Sign up and get all the latest, ad-free reviews, recipes and news sent to your inbox.
              </p>

              <form onSubmit={handleEmailSignup} className="space-y-6">
                <div>
                  <label className="block text-sm text-stone-700 mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Email address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-900"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 border-2 text-sm tracking-wider uppercase font-medium transition-colors"
                  style={{ borderColor: "#c89b8e", color: "#c89b8e" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#c89b8e"
                    e.currentTarget.style.color = "white"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent"
                    e.currentTarget.style.color = "#c89b8e"
                  }}
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  )
}
