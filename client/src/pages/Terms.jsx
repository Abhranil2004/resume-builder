import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Scale, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react'
import Footer from '../components/home/Footer'

const Terms = () => {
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
            <Scale className="size-7" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 mb-3">Terms of Service</h1>
          <p className="text-lg text-slate-600">Please read our terms of service before using the AI Resume Builder platform.</p>
          <p className="text-xs text-slate-400 mt-2 font-medium">Last updated: May 2026</p>
        </header>

        {/* Quick Highlights Alert Box */}
        <div className="bg-gradient-to-br from-green-500/5 to-emerald-500/10 border border-green-600/10 rounded-2xl p-6 mb-12 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="size-5 text-green-600" />
            Agreement Highlights
          </h3>
          <ul className="grid sm:grid-cols-2 gap-4 text-sm text-slate-600">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>Your Ownership:</strong> You retain 100% intellectual property ownership of all resume details you create or import.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>AI Features:</strong> Enhancements are powered by AI. Always verify accuracy for professional use.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>Fair Usage:</strong> Resume building is free for personal career-advancing purposes.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">•</span>
              <span><strong>Account Duty:</strong> Keep your login credentials confidential and secure at all times.</span>
            </li>
          </ul>
        </div>

        {/* Main Content Sections */}
        <div className="space-y-10 bg-white border border-slate-200/60 rounded-3xl p-8 sm:p-12 shadow-sm">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="size-5 text-green-600" />
              1. Acceptance of Terms
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              By registering an account or accessing the Resume Builder platform, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not access or use our services.
            </p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <HelpCircle className="size-5 text-green-600" />
              2. Description of Service
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              We provide a responsive, AI-assisted resume builder platform designed to parse PDF documents, enhance professional summaries, provide customized templates, and generate clean resume structures. 
            </p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="size-5 text-green-600" />
              3. AI Content Disclaimer
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Our professional summary and job description enhancements are generated by an artificial intelligence model (Gemini 2.5 Flash). While we aim to deliver high-quality, ATS-optimized text, we make no guarantees regarding the perfect accuracy, grammatical correctness, or career outcome of the generated text. 
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base font-semibold">
              It is solely your responsibility to review, proofread, and verify the accuracy of all information in your resumes before sharing them with employers.
            </p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. User Account and Responsibilities</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              To build and store resumes, you must register a secure account. You are fully responsible for:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Maintaining the confidentiality of your credentials.</li>
              <li>Ensuring that the details, profile images, and certificates uploaded do not violate third-party copyright.</li>
              <li>Preventing automated bot actions or scraping that degrades our system performance.</li>
            </ul>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">5. Limitation of Liability</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              The AI Resume Builder is provided on an "as is" and "as available" basis. Under no circumstances shall we be held liable for any career losses, failed job applications, data service disruptions, or indirect losses arising from your use of this software.
            </p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">6. Changes to Terms</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              We reserve the right to modify these Terms of Service at any time. Changes will be reflected by updating the "Last updated" date at the top of this document. Continued use of the platform constitutes agreement to the updated terms.
            </p>
          </section>

          <hr className="border-slate-100" />

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">7. Contact Information</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              If you have any questions or concerns regarding our terms, please contact us at:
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

export default Terms
