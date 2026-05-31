import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Mail, ArrowLeft, MessageSquare, Linkedin, Twitter, Github, Globe, ExternalLink } from 'lucide-react'
import Footer from '../components/home/Footer'

const Contact = () => {
  const { user } = useSelector(state => state.auth)

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const contactMethods = [
    {
      id: 'email',
      name: 'Email Address',
      value: 'abhranildutta.official@gmail.com',
      description: 'Send a direct message to my official inbox.',
      actionText: 'Send Email',
      actionUrl: 'mailto:abhranildutta.official@gmail.com',
      icon: Mail,
      accentClass: 'bg-green-50 text-green-600 border-green-100 hover:border-green-300'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn Profile',
      value: 'abhranil-dutta',
      description: 'Connect with me professionally on LinkedIn.',
      actionText: 'View Profile',
      actionUrl: 'https://www.linkedin.com/in/abhranil-dutta',
      icon: Linkedin,
      accentClass: 'bg-blue-50 text-blue-600 border-blue-100 hover:border-blue-300'
    },
    {
      id: 'github',
      name: 'GitHub Profile',
      value: 'Abhranil2004',
      description: 'Check out my code repositories and active projects.',
      actionText: 'View GitHub',
      actionUrl: 'https://github.com/Abhranil2004',
      icon: Github,
      accentClass: 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-400'
    },
    {
      id: 'twitter',
      name: 'Twitter / X',
      value: '@abhranil17',
      description: 'Follow me or send a direct DM on Twitter.',
      actionText: 'Connect on X',
      actionUrl: 'https://x.com/abhranil17',
      icon: Twitter,
      accentClass: 'bg-sky-50 text-sky-600 border-sky-100 hover:border-sky-300'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-green-100 flex flex-col">
      {/* Brand Header / Navbar */}
      <nav className="z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm bg-white border-b border-slate-200/80 sticky top-0 backdrop-blur bg-opacity-95">
        <Link to="/">
          <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-slate-800 font-medium">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <a href="/#features" className="hover:text-green-600 transition">Features</a>
          <a href="/#testimonials" className="hover:text-green-600 transition">Testimonials</a>
          <Link to="/contact" className="text-green-600 font-semibold transition">Contact</Link>
        </div>

        <div className="flex gap-2">
          {user ? (
            <Link to="/app" className="px-8 py-2 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-white font-medium shadow-sm ring-1 ring-green-400">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/app?state=register" className="hidden md:block px-6 py-2 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-white font-medium shadow-sm ring-1 ring-green-400">
                Get started
              </Link>
              <Link to="/app?state=login" className="hidden md:block px-6 py-2 border border-slate-300 active:scale-95 hover:bg-slate-50 transition-all rounded-full text-slate-700 hover:text-slate-900 font-medium">
                Login
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Decorative top accent glow */}
      <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-green-100/40 via-transparent to-transparent -z-10 pointer-events-none" />

      {/* Page Content */}
      <div className="max-w-5xl mx-auto px-6 py-16 flex-grow w-full">
        {/* Header Section */}
        <header className="mb-16 text-center max-w-2xl mx-auto">
          <div className="inline-flex p-3 bg-green-50 text-green-600 rounded-xl mb-4">
            <MessageSquare className="size-7" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-slate-600 font-medium">Have a question, feedback, or want to collaborate? Reach out directly via email or social platforms.</p>
        </header>

        {/* Contact Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {contactMethods.map((method) => {
            const IconComponent = method.icon
            return (
              <div key={method.id} className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all duration-300 group">
                <div className="space-y-4">
                  <div className={`inline-flex p-3 rounded-2xl ${method.accentClass.split(' ')[0]} ${method.accentClass.split(' ')[1]}`}>
                    <IconComponent className="size-6" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{method.name}</p>
                    <h3 className="text-lg font-bold text-slate-900 break-all">{method.value}</h3>
                    <p className="text-slate-500 text-sm mt-2 leading-relaxed">{method.description}</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <a href={method.actionUrl} target={method.id !== 'email' ? "_blank" : undefined} rel={method.id !== 'email' ? "noreferrer" : undefined} className="w-full py-3 px-6 bg-slate-50 border border-slate-200 hover:bg-green-500 hover:text-white hover:border-green-500 text-slate-700 rounded-2xl font-semibold shadow-sm transition-all duration-200 flex items-center justify-center gap-2">
                    <span>{method.actionText}</span>
                    <ExternalLink className="size-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Page Footer */}
      <Footer />
    </div>
  )
}

export default Contact
