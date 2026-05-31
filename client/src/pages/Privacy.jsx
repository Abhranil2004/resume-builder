import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Shield, Lock, Eye, CheckCircle2 } from 'lucide-react'
import Footer from '../components/home/Footer'

const Privacy = () => {
  const { user } = useSelector(state => state.auth)

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-green-100 flex flex-col">
      {/* Brand Header / Navbar */}
      <nav className="z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm bg-white border-b border-slate-200/80 sticky top-0 backdrop-blur bg-opacity-95">
        <Link to="/">
          <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-slate-800 font-medium">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <Link to="/about" className="hover:text-green-600 transition">About</Link>
          <a href="/#features" className="hover:text-green-600 transition">Features</a>
          <a href="/#testimonials" className="hover:text-green-600 transition">Testimonials</a>
          <a href="/#cta" className="hover:text-green-600 transition">Contact</a>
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
      <div className="max-w-4xl mx-auto px-6 py-16 flex-grow w-full">
        {/* Hero Section */}
        <header className="mb-12 text-center sm:text-left">
          <div className="inline-flex p-3 bg-green-50 text-green-600 rounded-xl mb-4">
            <Shield className="size-7" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-3">Privacy Policy</h1>
          <p className="text-lg text-slate-600">Your privacy is extremely important to us. Learn how we protect and manage your data.</p>
          <p className="text-xs text-slate-400 mt-2 font-medium">Last updated: May 2026</p>
        </header>

        {/* Quick Highlights Alert Box */}
        <div className="bg-gradient-to-br from-green-500/5 to-emerald-500/10 border border-green-600/10 rounded-2xl p-6 mb-12 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="size-5 text-green-600" />
            Privacy Takeaways
          </h3>
          <ul className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>Secure Extraction:</strong> Parsed PDF resume contents are only processed to build your profiles and are never shared.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>Absolute Control:</strong> You can mark your resumes public or private at any time, or delete them instantly.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>No Ads:</strong> We do not sell your personal data to advertisers or third parties.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>Encryption:</strong> Critical information, such as passwords, is heavily hashed and securely stored.</span>
            </li>
          </ul>
        </div>

        {/* Main Content Sections */}
        <div className="space-y-10 bg-white border border-slate-200/60 rounded-3xl p-8 sm:p-12 shadow-sm">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Eye className="size-5 text-green-600" />
              1. Information We Collect
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              We collect information to provide a highly tailored, AI-powered resume building experience. This includes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li><strong>Account Information:</strong> Name, email address, and hashed credentials provided during sign up.</li>
              <li><strong>Resume Content:</strong> Any information you manually input or extract from uploaded PDF documents, including contact details, education, professional experience, projects, and skills.</li>
              <li><strong>Images:</strong> User profile images uploaded for custom resume templates (processed via ImageKit).</li>
            </ul>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Lock className="size-5 text-green-600" />
              2. How We Use Your Information
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Your details are used exclusively to power the core functionalities of the Resume Builder:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Generating and formatting responsive resumes based on chosen designs.</li>
              <li>Providing AI-assisted enhancements to your professional summaries and job descriptions.</li>
              <li>Automating standard details extraction from uploaded PDF resumes.</li>
              <li>Hosting public resumes under a unique public sharing URL of your choice.</li>
            </ul>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Shield className="size-5 text-green-600" />
              3. Data Protection & Security
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              We employ strict industry-standard security protocols to keep your data safe:
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              All communications between your browser and our servers are encrypted via Secure Socket Layer (SSL). Critical personal data (like passwords) is securely hashed using bcrypt prior to database storage, ensuring absolute confidentiality.
            </p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Your Control and Rights</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              You maintain full ownership of your data at all times:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li><strong>Visibility Toggle:</strong> You decide whether a resume is strictly private (only accessible to you) or public (accessible via public URL).</li>
              <li><strong>Data Deletion:</strong> Deleting a resume on your dashboard completely removes it from our active databases.</li>
            </ul>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Contact Information</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              If you have any questions or concerns regarding our privacy practices, please contact us at:
            </p>
            <p className="text-green-600 font-semibold text-sm sm:text-base">
              Email: abhranildutta.official@gmail.com
            </p>
          </section>
        </div>
      </div>

      {/* Page Footer */}
      <Footer />
    </div>
  )
}

export default Privacy
