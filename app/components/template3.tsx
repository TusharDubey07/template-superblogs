"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
// Icon components for blog templates
export function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

export function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

export function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

export function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

export function MailIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

export function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  )
}

export function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

export function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  )
}

export function UserIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

export function TagIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
      <path d="M7 7h.01" />
    </svg>
  )
}

export function LinkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
}

export function BookmarkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  )
}

export function ShareIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </svg>
  )
}

export function ArrowLeftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  )
}

export function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  )
}

export function ArrowUpIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m5 10 7-7 7 7" />
      <path d="M12 3v18" />
    </svg>
  )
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
  googleAnalyticsId?: string
  googleAdSenseId?: string
}

interface Template3Props {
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
}

const themes: Theme[] = [
  {
    name: 'Light',
    bg: '#ffffff',
    text: '#1a1a1a',
    accent: '#3b82f6',
    muted: '#f1f5f9',
    border: '#e2e8f0',
  },
  {
    name: 'Warm',
    bg: '#fef9f3',
    text: '#2d1810',
    accent: '#ea580c',
    muted: '#fff7ed',
    border: '#fed7aa',
  },
  {
    name: 'Cool',
    bg: '#f0f4f8',
    text: '#1e293b',
    accent: '#0ea5e9',
    muted: '#e0f2fe',
    border: '#bae6fd',
  },
]

// Mock blog data for demonstration (fallback)
const mockBlog: Blog = {
  _id: "1",
  title: "Building Modern Web Applications with Next.js and TypeScript",
  slug: "building-modern-web-apps",
  author: {
    name: "Sarah Johnson",
    email: "sarah@example.com",
    company: {
      name: "TechCorp",
      email: "hello@techcorp.com",
    },
  },
  publishedAt: "2025-01-10T10:00:00Z",
  createdAt: "2025-01-10T10:00:00Z",
  readTime: 8,
  tags: ["Next.js", "TypeScript", "Web Development", "React", "Frontend"],
  referenceLinks: ["https://nextjs.org/docs", "https://www.typescriptlang.org/docs/", "https://react.dev"],
  coverImageUrl: "/modern-web-dev-workspace.png",
  richTextContent: {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "Modern web development has evolved significantly over the past few years. With the rise of frameworks like Next.js and the adoption of TypeScript, developers now have powerful tools at their disposal to build robust, scalable applications.",
          },
        ],
      },
      {
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: "Why Next.js?" }],
      },
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "Next.js has become the go-to framework for React developers who want to build production-ready applications. It provides server-side rendering, static site generation, and a fantastic developer experience out of the box.",
          },
        ],
      },
      {
        type: "heading",
        attrs: { level: 3 },
        content: [{ type: "text", text: "Key Features" }],
      },
      {
        type: "bulletList",
        content: [
          {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    marks: [{ type: "bold" }],
                    text: "Server-Side Rendering (SSR):",
                  },
                  { type: "text", text: " Improve SEO and initial page load performance" },
                ],
              },
            ],
          },
          {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    marks: [{ type: "bold" }],
                    text: "Static Site Generation (SSG):",
                  },
                  { type: "text", text: " Build fast, static pages at build time" },
                ],
              },
            ],
          },
          {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    marks: [{ type: "bold" }],
                    text: "API Routes:",
                  },
                  { type: "text", text: " Create backend endpoints within your Next.js application" },
                ],
              },
            ],
          },
        ],
      },
      {
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: "TypeScript Integration" }],
      },
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "TypeScript brings type safety to your JavaScript code, making it easier to catch bugs early and improve code maintainability. When combined with Next.js, you get a powerful development environment that scales with your application.",
          },
        ],
      },
      {
        type: "blockquote",
        content: [
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                marks: [{ type: "italic" }],
                text: "TypeScript is not just about catching errors - it's about enabling better tooling, documentation, and developer experience.",
              },
            ],
          },
        ],
      },
      {
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: "Best Practices" }],
      },
      {
        type: "orderedList",
        content: [
          {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: [{ type: "text", text: "Use TypeScript strict mode for maximum type safety" }],
              },
            ],
          },
          {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: [{ type: "text", text: "Leverage Next.js Image component for optimized images" }],
              },
            ],
          },
          {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: [{ type: "text", text: "Implement proper error boundaries and loading states" }],
              },
            ],
          },
          {
            type: "listItem",
            content: [
              {
                type: "paragraph",
                content: [{ type: "text", text: "Optimize for Core Web Vitals" }],
              },
            ],
          },
        ],
      },
      {
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: "Conclusion" }],
      },
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "Building with Next.js and TypeScript provides a solid foundation for creating modern web applications. The combination of powerful features, excellent developer experience, and strong type safety makes it an ideal choice for projects of any size.",
          },
        ],
      },
    ],
  },
}

export default function Template3Modern({ blog: blogProp, apiBaseUrl }: Template3Props) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" })
  const [isBookmarked, setIsBookmarked] = useState(false)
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

  const blog = blogProp || mockBlog
  const cleanApiUrl = apiBaseUrl?.trim().replace(/\s+/g, '').replace(/\/$/, '') || ''
  const cleanSlug = blog.slug?.trim().replace(/\s+/g, '') || ''

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (cleanApiUrl && cleanSlug) {
      try {
        const response = await fetch(`${cleanApiUrl}/api/v1/blogs/slug/${cleanSlug}/email-signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        })
        if (response.ok) {
          alert("Thank you for subscribing!")
          setEmail("")
        } else {
          alert("Something went wrong. Please try again.")
        }
      } catch (error) {
        alert("Something went wrong. Please try again.")
      }
    } else {
      alert("Thank you for subscribing!")
      setEmail("")
    }
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (cleanApiUrl && cleanSlug) {
      try {
        const response = await fetch(`${cleanApiUrl}/api/v1/blogs/slug/${cleanSlug}/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(contactForm),
        })
        if (response.ok) {
          alert("Thank you for your message! We will get back to you soon.")
          setContactForm({ name: "", email: "", message: "" })
          setIsContactModalOpen(false)
        } else {
          alert("Something went wrong. Please try again.")
        }
      } catch (error) {
        alert("Something went wrong. Please try again.")
      }
    } else {
      alert("Thank you for your message! We will get back to you soon.")
      setContactForm({ name: "", email: "", message: "" })
      setIsContactModalOpen(false)
    }
  }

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
        .template3-theme-switcher {
          position: relative;
        }
        
        .template3-theme-menu {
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
        
        .template3-theme-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .template3-theme-option:hover {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .template3-theme-option.active {
          background: rgba(0, 0, 0, 0.08);
        }
        
        .template3-theme-preview {
          width: 2rem;
          height: 2rem;
          border-radius: 0.5rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
        }
      `}</style>
      {/* Navigation */}
      <nav 
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{
          backgroundColor: `${currentTheme.bg}cc`,
          borderColor: currentTheme.border,
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-8">
              <a href="/" className="flex items-center gap-2" style={{ color: currentTheme.text }}>
                {blog.customHeader?.showLogo && blog.customHeader?.logoUrl ? (
                  <img src={blog.customHeader.logoUrl || "/placeholder.svg"} alt="Logo" className="h-8" />
                ) : (
                  <span className="text-xl font-semibold tracking-tight">Nexus</span>
                )}
              </a>
            
            </div>
            <div className="flex items-center gap-4">
              <div className="template3-theme-switcher" ref={themeMenuRef}>
                <button
                  onClick={() => setShowThemeMenu(!showThemeMenu)}
                  className="flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors"
                  style={{
                    backgroundColor: `${currentTheme.muted}`,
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
                  <div className="template3-theme-menu">
                    {themes.map((theme) => (
                      <div
                        key={theme.name}
                        className={`template3-theme-option ${currentTheme.name === theme.name ? 'active' : ''}`}
                        onClick={() => {
                          setCurrentTheme(theme)
                          setShowThemeMenu(false)
                        }}
                        style={{ color: theme.text }}
                      >
                        <div
                          className="template3-theme-preview"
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
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
                className="md:hidden"
                style={{ color: currentTheme.text }}
              >
                <MenuIcon />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        
      </nav>

      {/* Hero Section */}
      <div 
        className="border-b"
        style={{
          borderColor: currentTheme.border,
          background: `linear-gradient(to bottom, ${currentTheme.muted}80, ${currentTheme.bg})`,
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              {blog.tags && blog.tags.length > 0 && blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).length > 0 && (
                <span 
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: `${currentTheme.accent}1a`,
                    color: currentTheme.accent,
                  }}
                >
                  <TagIcon className="h-3 w-3" />
                  {blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0)[0]}
                </span>
              )}
            </div>
            <h1 
              className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: currentTheme.text }}
            >
              {blog.title}
            </h1>
            <div 
              className="mb-8 flex flex-wrap items-center gap-6 text-sm"
              style={{ color: `${currentTheme.text}cc` }}
            >
              {blog.author && typeof blog.author === 'object' && (
                <div className="flex items-center gap-3">
                  <div 
                    className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold"
                    style={{
                      backgroundColor: `${currentTheme.accent}1a`,
                      color: currentTheme.accent,
                    }}
                  >
                    {blog.author.company && typeof blog.author.company === 'object' 
                      ? (blog.author.company.name?.charAt(0) || 'C')
                      : (blog.author.name?.charAt(0) || 'A')}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium" style={{ color: currentTheme.text }}>
                      {blog.author.company && typeof blog.author.company === 'object' 
                        ? blog.author.company.name 
                        : blog.author.name || 'Anonymous'}
                    </span>
                    {blog.author.company && typeof blog.author.company === 'object' && blog.author.name && (
                      <span className="text-xs">By {blog.author.name}</span>
                    )}
                  </div>
                </div>
              )}
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <CalendarIcon />
                  {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                {blog.readTime && blog.readTime > 0 && (
                  <span className="flex items-center gap-1.5">
                    <ClockIcon />
                    {blog.readTime} min read
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  borderColor: currentTheme.border,
                  backgroundColor: isBookmarked ? `${currentTheme.accent}1a` : 'transparent',
                  color: isBookmarked ? currentTheme.accent : currentTheme.text,
                }}
                onMouseEnter={(e) => {
                  if (!isBookmarked) {
                    e.currentTarget.style.backgroundColor = currentTheme.muted
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isBookmarked) {
                    e.currentTarget.style.backgroundColor = 'transparent'
                  }
                }}
              >
                <BookmarkIcon className="h-4 w-4" />
                {isBookmarked ? "Saved" : "Save"}
              </button>
              <button 
                className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors"
                style={{
                  borderColor: currentTheme.border,
                  color: currentTheme.text,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = currentTheme.muted
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                }}
              >
                <ShareIcon className="h-4 w-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      {blog.coverImageUrl && (
        <div className="border-b" style={{ borderColor: currentTheme.border }}>
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={blog.coverImageUrl || "/placeholder.svg"}
                alt={blog.title}
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Table of Contents - Left Sidebar */}
          {tocItems.length > 0 && (
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24">
                <h3 
                  className="mb-4 text-sm font-semibold uppercase tracking-wide"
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
                    <p className="text-sm" style={{ color: `${currentTheme.text}80` }}>No table of contents available</p>
                  )}
                </nav>
              </div>
            </aside>
          )}

          {/* Main Article */}
          <main className={tocItems.length > 0 ? "lg:col-span-6" : "lg:col-span-9"}>
            <article className="prose prose-lg prose-slate mx-auto max-w-none dark:prose-invert">
              <style dangerouslySetInnerHTML={{ __html: `
                .prose {
                  color: ${currentTheme.text};
                }
                .prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6 {
                  color: ${currentTheme.text};
                }
                .prose a {
                  color: ${currentTheme.accent};
                }
                .prose code {
                  background-color: ${currentTheme.muted};
                  color: ${currentTheme.text};
                }
                .prose pre {
                  background-color: ${currentTheme.muted};
                  border-color: ${currentTheme.border};
                }
                .prose blockquote {
                  border-left-color: ${currentTheme.accent};
                  color: ${currentTheme.text}cc;
                }
                .prose strong {
                  color: ${currentTheme.text};
                }
              `}} />
              <div dangerouslySetInnerHTML={{ __html: blogContent }} />

              {/* References */}
              {blog.referenceLinks && blog.referenceLinks.length > 0 && (
                <section 
                  className="mt-12 border-t pt-8"
                  style={{ borderColor: currentTheme.border }}
                >
                  <h2 
                    className="mb-4 flex items-center gap-2 text-xl font-semibold"
                    style={{ color: currentTheme.text }}
                  >
                    <LinkIcon />
                    References
                  </h2>
                  <ol className="space-y-2">
                    {blog.referenceLinks.map((link: string, index: number) => (
                      <li key={index} className="text-sm">
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: currentTheme.accent }}
                          className="hover:underline"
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
                  className="mt-12 border-t pt-8"
                  style={{ borderColor: currentTheme.border }}
                >
                  <h3 
                    className="mb-4 text-sm font-semibold uppercase tracking-wide"
                    style={{ color: currentTheme.text }}
                  >
                    Tagged With
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
                        style={{
                          backgroundColor: currentTheme.muted,
                          color: currentTheme.text,
                        }}
                      >
                        <TagIcon className="h-3 w-3" />
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </main>

          {/* Newsletter Signup - Right Sidebar */}
          <aside className="lg:col-span-3">
            <div className="sticky top-24">
              <div 
                className="rounded-2xl border p-6"
                style={{
                  borderColor: currentTheme.border,
                  backgroundColor: currentTheme.muted,
                }}
              >
                <div 
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: `${currentTheme.accent}1a`,
                  }}
                >
                  <MailIcon className="h-6 w-6" style={{ color: currentTheme.accent }} />
                </div>
                <h3 
                  className="mb-2 text-lg font-semibold"
                  style={{ color: currentTheme.text }}
                >
                  Stay in the loop
                </h3>
                <p 
                  className="mb-6 text-sm"
                  style={{ color: `${currentTheme.text}cc` }}
                >
                  Get the latest insights delivered straight to your inbox. Join our growing community.
                </p>
                <form onSubmit={handleEmailSignup} className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none focus:ring-2"
                    style={{
                      borderColor: currentTheme.border,
                      backgroundColor: currentTheme.bg,
                      color: currentTheme.text,
                    }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    className="w-full rounded-lg px-4 py-2.5 text-sm font-medium transition-colors"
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
                  >
                    Subscribe
                  </button>
                </form>
                <p 
                  className="mt-4 text-xs"
                  style={{ color: `${currentTheme.text}80` }}
                >
                  No spam. Unsubscribe anytime.
                </p>
              </div>

              {/* Author Card */}
              {blog.author && typeof blog.author === 'object' && (
                <div 
                  className="mt-6 rounded-2xl border p-6"
                  style={{
                    borderColor: currentTheme.border,
                    backgroundColor: currentTheme.muted,
                  }}
                >
                  <div 
                    className="mb-4 flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold"
                    style={{
                      backgroundColor: `${currentTheme.accent}1a`,
                      color: currentTheme.accent,
                    }}
                  >
                    {blog.author.company && typeof blog.author.company === 'object' 
                      ? (blog.author.company.name?.charAt(0) || 'C')
                      : (blog.author.name?.charAt(0) || 'A')}
                  </div>
                  <h4 
                    className="mb-1 font-semibold"
                    style={{ color: currentTheme.text }}
                  >
                    {blog.author.company && typeof blog.author.company === 'object' 
                      ? blog.author.company.name 
                      : blog.author.name || 'Anonymous'}
                  </h4>
                  {blog.author.company && typeof blog.author.company === 'object' && blog.author.name && (
                    <p 
                      className="mb-3 text-sm"
                      style={{ color: `${currentTheme.text}cc` }}
                    >
                      Written by {blog.author.name}
                    </p>
                  )}
                  <p 
                    className="text-sm"
                    style={{ color: `${currentTheme.text}cc` }}
                  >
                    Sharing insights and stories from the world of technology and innovation.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer 
        className="border-t"
        style={{
          borderColor: currentTheme.border,
          backgroundColor: currentTheme.muted,
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                {blog.customFooter?.logoUrl || blog.customHeader?.logoUrl ? (
                  <img src={blog.customFooter?.logoUrl || blog.customHeader?.logoUrl} alt="Logo" className="h-8" />
                ) : (
                  <span className="text-xl font-semibold" style={{ color: currentTheme.text }}>Nexus</span>
                )}
              </div>
              <p 
                className="mb-6 max-w-md text-sm"
                style={{ color: `${currentTheme.text}cc` }}
              >
                Delivering quality content and insights to help you stay ahead in the rapidly evolving world of
                technology.
              </p>
              
            </div>
           
           
          </div>
          <div 
            className="mt-12 border-t pt-8 text-center text-sm"
            style={{
              borderColor: currentTheme.border,
              color: `${currentTheme.text}80`,
            }}
          >
            <p>&copy; {new Date().getFullYear()} Nexus. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      
    </div>
  )
}
