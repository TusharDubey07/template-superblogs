'use client';

import { useState, useEffect, useRef } from 'react';
import type React from 'react';

// Icon components
function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

function TwitterIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

function CloseIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

function MailIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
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
  );
}

type Theme = {
  name: string;
  bg: string;
  text: string;
  heroBg: string;
}

const themes: Theme[] = [
  {
    name: 'Light',
    bg: '#ffffff',
    text: '#1a1a1a',
    heroBg: 'linear-gradient(135deg, #FFF8E1 0%, #FFECB3 50%, #FFE082 100%)',
  },
 
  {
    name: 'Warm',
    bg: '#fef9f3',
    text: '#2d1810',
    heroBg: 'linear-gradient(135deg, #FFF4E6 0%, #FFE5CC 50%, #FFD9B3 100%)',
  },
  {
    name: 'Cool',
    bg: '#f0f4f8',
    text: '#1e293b',
    heroBg: 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 50%, #93C5FD 100%)',
  },
];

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

interface Template2Props {
  blog: Blog;
  apiBaseUrl: string;
}

export default function Template2Bold({ blog, apiBaseUrl }: Template2Props) {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0]);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  // Close theme menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setShowThemeMenu(false);
      }
    };

    if (showThemeMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showThemeMenu]);

  const cleanApiUrl = apiBaseUrl.trim().replace(/\s+/g, '').replace(/\/$/, '');
  const cleanSlug = blog.slug.trim().replace(/\s+/g, '');

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${cleanApiUrl}/api/v1/blogs/slug/${cleanSlug}/email-signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        alert('Thank you for subscribing!');
        setEmail('');
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${cleanApiUrl}/api/v1/blogs/slug/${cleanSlug}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      if (response.ok) {
        alert('Thank you for your message! We will get back to you soon.');
        setContactForm({ name: '', email: '', message: '' });
        setIsContactModalOpen(false);
      }
    } catch (error) {
      alert('Something went wrong. Please try again.');
    }
  };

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
      className="template2-bold"
      style={{
        backgroundColor: currentTheme.bg,
        color: currentTheme.text,
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      <style jsx global>{`
        /* Template 2: Bold & Playful (Bumble-inspired) */
        .template2-bold {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
          line-height: 1.6;
        }
        
        .template2-theme-switcher {
          position: relative;
        }
        
        .template2-theme-menu {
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
        
        .template2-theme-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .template2-theme-option:hover {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .template2-theme-option.active {
          background: rgba(0, 0, 0, 0.08);
        }
        
        .template2-theme-preview {
          width: 2rem;
          height: 2rem;
          border-radius: 0.5rem;
          border: 2px solid rgba(0, 0, 0, 0.1);
        }

        .template2-navbar {
          padding: 1.5rem 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          transition: background-color 0.3s ease;
        }

        .template2-nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .template2-nav-logo a {
          font-size: 1.75rem;
          font-weight: 700;
          text-decoration: none;
          letter-spacing: -0.02em;
          transition: color 0.3s ease;
        }

        .template2-logo-img {
          height: 40px;
          width: auto;
          object-fit: contain;
        }

        .template2-nav-links {
          display: flex;
          gap: 2.5rem;
        }

        .template2-nav-links a {
          text-decoration: none;
          font-size: 1rem;
          font-weight: 500;
          transition: opacity 0.2s;
          opacity: 0.7;
        }

        .template2-nav-links a:hover {
          opacity: 1;
        }

        .template2-contact-btn {
          border: none;
          padding: 0.75rem 1.75rem;
          border-radius: 50px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .template2-contact-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
          opacity: 0.9;
        }
        
        .template2-theme-btn {
          background: rgba(0, 0, 0, 0.05);
          border: 1px solid rgba(0, 0, 0, 0.1);
          padding: 0.5rem 1rem;
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .template2-theme-btn:hover {
          background: rgba(0, 0, 0, 0.08);
        }

        .template2-hero {
          padding: 4rem 2rem;
          margin-bottom: 3rem;
          transition: background 0.3s ease;
        }

        .template2-hero-content {
          max-width: 1400px;
          margin: 0 auto;
        }

        .template2-title {
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 2rem;
          letter-spacing: -0.03em;
          transition: color 0.3s ease;
        }

        .template2-hero-meta {
          display: flex;
          align-items: center;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .template2-author-badge {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.8);
          padding: 0.75rem 1.25rem;
          border-radius: 50px;
          backdrop-filter: blur(10px);
        }

        .template2-author-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.125rem;
          font-weight: 700;
          flex-shrink: 0;
          transition: background 0.3s ease;
        }

        .template2-author-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .template2-author-name {
          font-weight: 600;
          font-size: 0.95rem;
          transition: color 0.3s ease;
        }

        .template2-author-by {
          font-size: 0.875rem;
          opacity: 0.7;
          transition: opacity 0.3s ease;
        }

        .template2-meta-badges {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .template2-meta-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.8);
          padding: 0.625rem 1.125rem;
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 500;
          backdrop-filter: blur(10px);
          transition: color 0.3s ease;
        }

        .template2-icon {
          width: 16px;
          height: 16px;
        }

        .template2-hero-image {
          max-width: 1400px;
          margin: 3rem auto 0;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        }

        .template2-hero-image img {
          width: 100%;
          height: auto;
          display: block;
        }

        .template2-container {
          flex: 1;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
          padding: 3rem 2rem;
        }

        .template2-layout {
          display: grid;
          grid-template-columns: 240px 1fr 300px;
          gap: 3rem;
        }

        .template2-sidebar-left {
          position: sticky;
          top: 100px;
          height: fit-content;
          max-height: calc(100vh - 120px);
          overflow-y: auto;
        }

        .template2-toc {
          background: rgba(0, 0, 0, 0.02);
          padding: 1.5rem;
          border-radius: 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: background-color 0.3s ease;
        }

        .template2-toc-title {
          font-size: 0.875rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 1.25rem;
          transition: color 0.3s ease;
        }

        .template2-toc-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .template2-toc-item {
          margin-bottom: 0.625rem;
        }

        .template2-toc-item a {
          font-size: 0.875rem;
          display: block;
          padding: 0.625rem 0.875rem;
          text-decoration: none;
          transition: all 0.2s;
          border-radius: 12px;
          font-weight: 500;
          opacity: 0.7;
        }

        .template2-toc-item a:hover {
          background: rgba(255, 255, 255, 0.6);
          opacity: 1;
          transform: translateX(4px);
        }

        .template2-toc-level-3 {
          padding-left: 1.25rem;
          font-size: 0.8125rem;
        }

        .template2-main {
          max-width: 800px;
        }

        .template2-article {
          background: transparent;
          transition: background-color 0.3s ease;
        }

        .template2-content {
          line-height: 1.9;
          font-size: 1.125rem;
          transition: color 0.3s ease;
        }

        .template2-content h2 {
          font-size: 2.25rem;
          font-weight: 800;
          margin-top: 3.5rem;
          margin-bottom: 1.5rem;
          scroll-margin-top: 100px;
          letter-spacing: -0.02em;
          transition: color 0.3s ease;
        }

        .template2-content h3 {
          font-size: 1.75rem;
          font-weight: 700;
          margin-top: 2.5rem;
          margin-bottom: 1.25rem;
          scroll-margin-top: 100px;
          transition: color 0.3s ease;
        }

        .template2-content p {
          margin-bottom: 1.75rem;
          opacity: 0.9;
          transition: opacity 0.3s ease;
        }

        .template2-content img {
          margin: 3rem auto;
          border-radius: 20px;
          max-width: 100%;
          height: auto;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }

        .template2-content a {
          text-decoration: underline;
          text-underline-offset: 4px;
          font-weight: 500;
          transition: opacity 0.2s;
        }

        .template2-content a:hover {
          opacity: 0.7;
        }

        .template2-content ul,
        .template2-content ol {
          margin: 1.75rem 0;
          padding-left: 2rem;
        }

        .template2-content li {
          margin-bottom: 0.875rem;
        }

        .template2-content blockquote {
          border-left: 4px solid currentColor;
          padding-left: 1.75rem;
          margin: 2.5rem 0;
          font-style: italic;
          opacity: 0.7;
          background: rgba(0, 0, 0, 0.02);
          padding: 1.5rem 1.75rem;
          border-radius: 12px;
          transition: opacity 0.3s ease, background-color 0.3s ease;
        }

        .template2-content code {
          background: rgba(0, 0, 0, 0.05);
          padding: 0.25rem 0.625rem;
          border-radius: 8px;
          font-size: 0.9em;
          font-family: 'Courier New', monospace;
          font-weight: 500;
          transition: background-color 0.3s ease;
        }

        .template2-content pre {
          background: rgba(0, 0, 0, 0.05);
          padding: 1.75rem;
          border-radius: 16px;
          overflow-x: auto;
          margin: 2.5rem 0;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
          transition: background-color 0.3s ease;
        }

        .template2-content pre code {
          background: none;
          padding: 0;
        }

        .template2-references {
          margin-top: 4rem;
          padding-top: 2.5rem;
          border-top: 2px solid rgba(0, 0, 0, 0.1);
          transition: border-color 0.3s ease;
        }

        .template2-references-title {
          font-size: 1.75rem;
          font-weight: 800;
          margin-bottom: 1.75rem;
          transition: color 0.3s ease;
        }

        .template2-references-list {
          list-style: decimal;
          padding-left: 2rem;
          line-height: 2.25;
        }

        .template2-references-list li {
          margin-bottom: 1.25rem;
        }

        .template2-references-list a {
          text-decoration: underline;
          word-break: break-all;
          font-weight: 500;
          transition: opacity 0.2s;
        }
        
        .template2-references-list a:hover {
          opacity: 0.7;
        }

        .template2-tags {
          margin-top: 3.5rem;
          padding-top: 2.5rem;
          border-top: 2px solid rgba(0, 0, 0, 0.1);
          transition: border-color 0.3s ease;
        }

        .template2-tags-title {
          font-size: 1.125rem;
          font-weight: 700;
          margin-bottom: 1.25rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: color 0.3s ease;
        }

        .template2-tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.875rem;
        }

        .template2-tag {
          display: inline-block;
          padding: 0.625rem 1.25rem;
          background: rgba(0, 0, 0, 0.05);
          border-radius: 50px;
          font-size: 0.875rem;
          font-weight: 600;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .template2-tag:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
          background: rgba(0, 0, 0, 0.08);
        }

        .template2-sidebar-right {
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .template2-signup {
          background: rgba(0, 0, 0, 0.05);
          padding: 2.5rem;
          border-radius: 24px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
          transition: background-color 0.3s ease;
        }

        .template2-signup-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .template2-signup-icon {
          width: 28px;
          height: 28px;
          transition: color 0.3s ease;
        }

        .template2-signup-title {
          font-size: 1.5rem;
          font-weight: 800;
          transition: color 0.3s ease;
        }

        .template2-signup-subtitle {
          font-size: 0.95rem;
          margin-bottom: 1.75rem;
          line-height: 1.5;
          opacity: 0.8;
          transition: opacity 0.3s ease;
        }

        .template2-signup-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .template2-signup-input {
          padding: 0.875rem 1.25rem;
          border: 2px solid rgba(26, 26, 26, 0.1);
          border-radius: 50px;
          font-size: 0.95rem;
          width: 100%;
          background: rgba(255, 255, 255, 0.9);
          transition: all 0.2s;
        }

        .template2-signup-input:focus {
          outline: none;
          border-color: rgba(26, 26, 26, 0.3);
          background: #ffffff;
        }

        .template2-signup-btn {
          color: #ffffff;
          border: none;
          padding: 0.875rem 1.25rem;
          border-radius: 50px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .template2-signup-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
          opacity: 0.9;
        }

        .template2-footer {
          background: rgba(0, 0, 0, 0.02);
          padding: 3.5rem 0;
          margin-top: 4rem;
          transition: background-color 0.3s ease;
        }

        .template2-footer-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .template2-footer-brand {
          display: flex;
          align-items: center;
        }

        .template2-footer-logo {
          max-height: 36px;
          width: auto;
          object-fit: contain;
        }

        .template2-footer-logo-text {
          font-size: 1.25rem;
          font-weight: 800;
          color: #1a1a1a;
        }

        .template2-footer-links {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .template2-footer-links a {
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: opacity 0.2s;
          opacity: 0.7;
        }

        .template2-footer-links a:hover {
          opacity: 1;
        }

        .template2-footer-social {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .template2-footer-social a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          transition: all 0.3s;
        }

        .template2-footer-social a:hover {
          background: rgba(255, 255, 255, 0.9);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .template2-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.6);
          z-index: 10000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          backdrop-filter: blur(4px);
        }

        .template2-modal-content {
          background: #ffffff;
          border-radius: 24px;
          padding: 3rem;
          max-width: 500px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.3);
        }

        .template2-modal-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: #f5f5f5;
          border: none;
          cursor: pointer;
          color: #6b6b6b;
          padding: 0.625rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          width: 36px;
          height: 36px;
        }

        .template2-modal-close:hover {
          background: #e5e5e5;
          color: #1a1a1a;
        }

        .template2-modal-title {
          margin: 0 0 2rem 0;
          font-size: 2rem;
          font-weight: 800;
          transition: color 0.3s ease;
        }

        .template2-modal-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .template2-modal-form input,
        .template2-modal-form textarea {
          padding: 1rem 1.25rem;
          border: 2px solid #e5e5e5;
          border-radius: 12px;
          font-size: 0.95rem;
          font-family: inherit;
          transition: all 0.2s;
          background: #ffffff;
        }

        .template2-modal-form input:focus,
        .template2-modal-form textarea:focus {
          outline: none;
          border-color: #FFD700;
          box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.1);
        }

        .template2-modal-form textarea {
          resize: vertical;
          min-height: 120px;
        }

        .template2-modal-submit {
          background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
          color: #1a1a1a;
          border: none;
          padding: 1rem 1.25rem;
          border-radius: 50px;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 0.5rem;
          box-shadow: 0 4px 12px rgba(255, 215, 0, 0.3);
        }

        .template2-modal-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(255, 215, 0, 0.4);
        }

        @media (max-width: 1200px) {
          .template2-layout {
            grid-template-columns: 200px 1fr 280px;
            gap: 2rem;
          }
        }

        @media (max-width: 968px) {
          .template2-layout {
            grid-template-columns: 1fr;
          }
          
          .template2-sidebar-left,
          .template2-sidebar-right {
            position: static;
          }
          
          .template2-title {
            font-size: 3rem;
          }
          
          .template2-hero {
            padding: 3rem 1.5rem;
          }
          
          .template2-container {
            padding: 2rem 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .template2-nav-container {
            flex-wrap: wrap;
            gap: 1rem;
          }
          
          .template2-nav-links {
            display: none;
          }
          
          .template2-title {
            font-size: 2.25rem;
          }
          
          .template2-content {
            font-size: 1rem;
          }
          
          .template2-footer-container {
            flex-direction: column;
            text-align: center;
          }
          
          .template2-hero-meta {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
      {/* Navbar */}
      <nav className="template2-navbar">
        <div className="template2-nav-container">
          <div className="template2-nav-logo">
            {blog.customHeader?.showLogo && blog.customHeader?.logoUrl ? (
              <a href="/">
                <img src={blog.customHeader.logoUrl} alt="Logo" className="template2-logo-img" />
              </a>
            ) : (
              <a href="/">ContentNexus</a>
            )}
          </div>
          
          <div className="template2-theme-switcher" ref={themeMenuRef}>
            <button
              className="template2-theme-btn"
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              style={{ color: currentTheme.text }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              Theme
            </button>
            {showThemeMenu && (
              <div className="template2-theme-menu">
                {themes.map((theme) => (
                  <div
                    key={theme.name}
                    className={`template2-theme-option ${currentTheme.name === theme.name ? 'active' : ''}`}
                    onClick={() => {
                      setCurrentTheme(theme);
                      setShowThemeMenu(false);
                    }}
                    style={{ color: theme.text }}
                  >
                    <div
                      className="template2-theme-preview"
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
      </nav>

      {/* Hero Section */}
      <div 
        className="template2-hero"
        style={{ background: currentTheme.heroBg }}
      >
        <div className="template2-hero-content">
          <h1 className="template2-title" style={{ color: currentTheme.text }}>{blog.title}</h1>
          <div className="template2-hero-meta">
            {blog.author && typeof blog.author === 'object' && (
              <div className="template2-author-badge">
                    <div 
                      className="template2-author-avatar"
                      style={{ 
                        background: `linear-gradient(135deg, ${currentTheme.text} 0%, ${currentTheme.text}dd 100%)`,
                        color: currentTheme.bg 
                      }}
                    >
                      {blog.author.company && typeof blog.author.company === 'object' 
                        ? (blog.author.company.name?.charAt(0) || 'C')
                        : (blog.author.name?.charAt(0) || 'A')}
                    </div>
                <div className="template2-author-info">
                  {blog.author.company && typeof blog.author.company === 'object' ? (
                    <>
                      <span className="template2-author-name" style={{ color: currentTheme.text }}>{blog.author.company.name || 'Company'}</span>
                      {blog.author.name && <span className="template2-author-by" style={{ color: currentTheme.text }}>By {blog.author.name}</span>}
                    </>
                  ) : (
                    <>
                      <span className="template2-author-name" style={{ color: currentTheme.text }}>{blog.author.name || 'Anonymous'}</span>
                    </>
                  )}
                </div>
              </div>
            )}
            <div className="template2-meta-badges">
              <span className="template2-meta-badge" style={{ color: currentTheme.text }}>
                <CalendarIcon className="template2-icon" />
                {new Date(blog.publishedAt || blog.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              {blog.readTime && blog.readTime > 0 && (
                <span className="template2-meta-badge" style={{ color: currentTheme.text }}>
                  <ClockIcon className="template2-icon" />
                  {blog.readTime} min
                </span>
              )}
            </div>
          </div>
        </div>
        {blog.coverImageUrl && (
          <div className="template2-hero-image">
            <img src={blog.coverImageUrl} alt={blog.title} />
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="template2-container ">
        <div className="template2-layout">
          {/* Left Sidebar - TOC */}
          {tocItems.length > 0 && (
            <aside className="template2-sidebar-left">
              <div className="template2-toc">
                <h3 className="template2-toc-title" style={{ color: currentTheme.text }}>Contents</h3>
                <ul className="template2-toc-list">
                  {tocItems.length > 0 ? (
                    tocItems.map((item, index) => {
                      const id = item.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                      return (
                        <li key={index} className="template2-toc-item">
                          <a href={`#${id}`} style={{ color: currentTheme.text }}>{item}</a>
                        </li>
                      );
                    })
                  ) : (
                    <li className="template2-toc-item">
                      <span style={{ color: currentTheme.text, opacity: 0.7 }}>No table of contents available</span>
                    </li>
                  )}
                </ul>
              </div>
            </aside>
          )}

          {/* Main Article */}
          <main className="template2-main space-y-4" style={{ color: currentTheme.text, backgroundColor: currentTheme.bg }}>
            <article className="template2-article">
              <div
                className="template2-content"
                dangerouslySetInnerHTML={{ __html: blogContent }}
              />

              {blog.referenceLinks && blog.referenceLinks.length > 0 && (
                <section className="template2-references">
                  <h2 className="template2-references-title" style={{ color: currentTheme.text }}>References</h2>
                  <ol className="template2-references-list">
                    {blog.referenceLinks.map((link: string, index: number) => (
                      <li key={index}>
                        <a href={link} target="_blank" rel="noopener noreferrer" style={{ color: currentTheme.text }}>{link}</a>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {blog.tags && Array.isArray(blog.tags) && blog.tags.length > 0 && (
                <div className="template2-tags">
                  <h3 className="template2-tags-title" style={{ color: currentTheme.text }}>Tags</h3>
                  <div className="template2-tags-list">
                    {blog.tags.filter((tag: any) => tag && typeof tag === 'string' && tag.trim().length > 0).map((tag: string, index: number) => (
                      <span key={`tag-${index}`} className="template2-tag" style={{ color: currentTheme.text }}>
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </main>

          {/* Right Sidebar - Email Signup */}
          <aside className="template2-sidebar-right">
            <div className="template2-signup">
              <div className="template2-signup-header">
                <MailIcon className="template2-signup-icon" style={{ color: currentTheme.text }} />
                <h3 className="template2-signup-title" style={{ color: currentTheme.text }}>Stay Updated</h3>
              </div>
              <p className="template2-signup-subtitle" style={{ color: currentTheme.text }}>Get the latest posts delivered to your inbox</p>
              <form className="template2-signup-form" onSubmit={handleEmailSignup}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="template2-signup-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button 
                  type="submit" 
                  className="template2-signup-btn"
                  style={{ backgroundColor: currentTheme.text }}
                >
                  Subscribe
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="template2-footer">
        <div className="template2-footer-container">
          <div className="template2-footer-brand">
            {blog.customFooter?.logoUrl ? (
              <img src={blog.customFooter.logoUrl} alt="Logo" className="template2-footer-logo" />
            ) : (
              blog.customHeader?.logoUrl ? (
                <img src={blog.customHeader.logoUrl} alt="Logo" className="template2-footer-logo" />
              ) : (
                <span className="template2-footer-logo-text" style={{ color: currentTheme.text }}>ContentNexus</span>
              )
            )}
          </div>
          
         
        </div>
      </footer>

      {/* Contact Modal */}
      {isContactModalOpen && (
        <div className="template2-modal-overlay" onClick={() => setIsContactModalOpen(false)}>
          <div className="template2-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="template2-modal-close" onClick={() => setIsContactModalOpen(false)}>
              <CloseIcon />
            </button>
            <h2 className="template2-modal-title" style={{ color: currentTheme.text }}>Contact Us</h2>
            <form className="template2-modal-form" onSubmit={handleContactSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                required
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                required
              />
              <button 
                type="submit" 
                className="template2-modal-submit"
                style={{ 
                  background: `linear-gradient(135deg, ${currentTheme.text} 0%, ${currentTheme.text}dd 100%)`,
                  color: currentTheme.bg 
                }}
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

