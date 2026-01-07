import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Blog Templates
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our collection of modern, responsive blog templates
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {/* Template 1: Minimal */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gray-800 rounded-lg flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">M</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  Minimal
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 1: Modern Minimal
              </h2>
              <p className="text-gray-600 mb-4">
                Clean, spacious design inspired by Canva. Perfect for professional blogs with a focus on content.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                  Clean typography
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                  Minimal navigation
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                  Table of contents
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                  Email signup form
                </li>
              </ul>
              <Link
                href="/template1"
                className="block w-full text-center bg-gray-900 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
              >
                View Template 1
              </Link>
            </div>
          </div>

          {/* Template 2: Bold */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-yellow-200 via-orange-200 to-yellow-300 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">B</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Bold
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 2: Bold & Playful
              </h2>
              <p className="text-gray-600 mb-4">
                Vibrant, rounded design inspired by Bumble. Great for engaging content with a friendly feel.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-2"></span>
                  Gradient hero section
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-2"></span>
                  Rounded elements
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-2"></span>
                  Playful color scheme
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mr-2"></span>
                  Email signup form
                </li>
              </ul>
              <Link
                href="/template2"
                className="block w-full text-center bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 py-3 px-6 rounded-full font-bold hover:from-yellow-500 hover:to-orange-600 transition-all shadow-md"
          >
                View Template 2
              </Link>
            </div>
          </div>

          {/* Template 3: Modern */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">3</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Modern
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 3: Modern & Professional
              </h2>
              <p className="text-gray-600 mb-4">
                Sleek, modern design with professional styling. Perfect for tech blogs and professional content.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                  Modern card-based layout
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                  Bookmark & share features
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                  Mobile-responsive menu
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-2"></span>
                  Author card sidebar
                </li>
              </ul>
              <Link
                href="/template3"
                className="block w-full text-center bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all shadow-md"
              >
                View Template 3
              </Link>
            </div>
          </div>

          {/* Template 4: Content Hub */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">4</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Content Hub
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 4: Content Hub
              </h2>
              <p className="text-gray-600 mb-4">
                Modern gradient design with sleek styling. Perfect for content-focused blogs with professional aesthetics.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Gradient hero section
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Scroll to top button
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Share dropdown menu
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Newsletter signup card
                </li>
              </ul>
              <Link
                href="/template4"
                className="block w-full text-center bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all shadow-md"
              >
                View Template 4
              </Link>
            </div>
          </div>

          {/* Template 5: Editorial */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-stone-100 via-stone-200 to-stone-300 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-stone-800 to-stone-900 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">5</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Editorial
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 5: Editorial
              </h2>
              <p className="text-gray-600 mb-4">
                Elegant editorial design with serif typography. Perfect for magazine-style blogs and long-form content.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-stone-600 rounded-full mr-2"></span>
                  Editorial typography
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-stone-600 rounded-full mr-2"></span>
                  Asymmetric grid layout
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-stone-600 rounded-full mr-2"></span>
                  Share modal
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-stone-600 rounded-full mr-2"></span>
                  Featured author bio
                </li>
              </ul>
              <Link
                href="/template5"
                className="block w-full text-center bg-gradient-to-r from-stone-800 to-stone-900 text-white py-3 px-6 rounded-lg font-semibold hover:from-stone-900 hover:to-black transition-all shadow-md"
          >
                View Template 5
              </Link>
            </div>
          </div>

          {/* Template 6: Luxury */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">6</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Luxury
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 6: Luxury Journal
              </h2>
              <p className="text-gray-600 mb-4">
                Premium dark theme with elegant typography. Perfect for high-end content with sophisticated aesthetics.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></span>
                  Dark luxury theme
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></span>
                  Glass morphism effects
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></span>
                  Premium typography
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"></span>
                  Newsletter modal
                </li>
              </ul>
              <Link
                href="/template6"
                className="block w-full text-center bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-amber-600 hover:to-orange-700 transition-all shadow-md"
              >
                View Template 6
              </Link>
            </div>
          </div>

          {/* Template 7: Minimal Personal */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-neutral-50 via-gray-50 to-neutral-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-black to-gray-800 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">7</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  Personal
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 7: Minimal Personal
              </h2>
              <p className="text-gray-600 mb-4">
                Clean, minimal design with personal touch. Perfect for personal blogs with elegant typography and simple navigation.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-2"></span>
                  Minimal black & white design
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-2"></span>
                  Personal blog aesthetic
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-2"></span>
                  Comments section
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-2"></span>
                  Contact form
                </li>
              </ul>
              <Link
                href="/template7"
                className="block w-full text-center bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-800 transition-all shadow-md"
              >
                View Template 7
              </Link>
            </div>
          </div>

          {/* Template 8: News & Opinion */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-2xl font-bold">8</span>
                </div>
                <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                  News & Opinion
                </h3>
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Template 8: TheHours
              </h2>
              <p className="text-gray-600 mb-4">
                Bold news blog design with professional styling. Perfect for news sites and opinion blogs with a modern editorial feel.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  News blog layout
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Bold typography
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Table of contents
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Newsletter signup
                </li>
              </ul>
              <Link
                href="/template8"
                className="block w-full text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all shadow-md"
              >
                View Template 8
              </Link>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            All templates are fully responsive and include:
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">Table of Contents</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">Email Signup</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">Contact Modal</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">Rich Text Support</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">Theme Switcher</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">SEO Optimized</span>
            <span className="px-4 py-2 bg-white rounded-full shadow-sm">Mobile Responsive</span>
          </div>
        </div>
      </main>
    </div>
  );
}
