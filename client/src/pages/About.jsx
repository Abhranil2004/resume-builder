import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { 
  Sparkles, 
  Cpu, 
  FileText, 
  Camera, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  Globe, 
  Menu, 
  X, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Flame 
} from 'lucide-react'
import Footer from '../components/home/Footer'

const About = () => {
  const { user } = useSelector(state => state.auth)
  const [menuOpen, setMenuOpen] = useState(false)

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-green-100 flex flex-col overflow-x-hidden">
      {/* Brand Header / Navbar */}
      <nav className="z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-40 text-sm bg-white border-b border-slate-200/80 sticky top-0 backdrop-blur bg-opacity-95 shadow-sm">
        <Link to="/">
          <img src="/logo.svg" alt="logo" className="h-11 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-slate-800 font-medium">
          <Link to="/" className="hover:text-green-600 transition">Home</Link>
          <Link to="/about" className="text-green-600 font-semibold transition">About</Link>
          <a href="/#features" className="hover:text-green-600 transition">Features</a>
          <a href="/#testimonials" className="hover:text-green-600 transition">Testimonials</a>
          <a href="/#cta" className="hover:text-green-600 transition">Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <Link to="/app" className="px-8 py-2 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-white font-medium shadow-sm ring-1 ring-green-400">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/app?state=register" className="px-6 py-2 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-white font-medium shadow-sm ring-1 ring-green-400">
                Get started
              </Link>
              <Link to="/app?state=login" className="px-6 py-2 border border-slate-300 active:scale-95 hover:bg-slate-50 transition-all rounded-full text-slate-700 hover:text-slate-900 font-medium">
                Login
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button onClick={() => setMenuOpen(true)} className="md:hidden active:scale-90 transition text-slate-700 hover:text-green-600" aria-label="Toggle menu">
          <Menu className="size-6" />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[100] bg-slate-900/90 text-white backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`} >
        <Link to="/" className="hover:text-green-400 transition" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/about" className="text-green-400 font-semibold transition" onClick={() => setMenuOpen(false)}>About</Link>
        <a href="/#features" className="hover:text-green-400 transition" onClick={() => setMenuOpen(false)}>Features</a>
        <a href="/#testimonials" className="hover:text-green-400 transition" onClick={() => setMenuOpen(false)}>Testimonials</a>
        <a href="/#cta" className="hover:text-green-400 transition" onClick={() => setMenuOpen(false)}>Contact</a>
        
        <div className="flex flex-col gap-3 w-64 mt-4">
          {user ? (
            <Link to="/app" onClick={() => setMenuOpen(false)} className="w-full text-center px-6 py-3 bg-green-500 hover:bg-green-600 transition rounded-full text-white font-medium">
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/app?state=register" onClick={() => setMenuOpen(false)} className="w-full text-center px-6 py-3 bg-green-500 hover:bg-green-600 transition rounded-full text-white font-medium">
                Get started
              </Link>
              <Link to="/app?state=login" onClick={() => setMenuOpen(false)} className="w-full text-center px-6 py-3 border border-slate-700 hover:bg-slate-800 transition rounded-full text-white font-medium">
                Login
              </Link>
            </>
          )}
        </div>

        <button onClick={() => setMenuOpen(false)} className="mt-8 active:scale-95 transition size-12 items-center justify-center bg-green-600 hover:bg-green-700 text-white rounded-full flex border border-green-500" aria-label="Close menu">
          <X className="size-6" />
        </button>
      </div>

      {/* Decorative top accent glow */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-green-100/50 via-emerald-50/20 to-transparent -z-10 pointer-events-none" />

      {/* Main Content Container */}
      <main className="flex-grow w-full">
        {/* Section 1: Hero & Vision */}
        <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-100 border border-green-200 text-green-700 font-semibold text-xs tracking-wider uppercase mb-6 animate-pulse">
            <Sparkles className="size-3.5 fill-green-600 text-green-600" />
            <span>Discover Our Origin</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
            Crafting the Future of <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 bg-clip-text text-transparent">
              Professional Career Identity
            </span>
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mt-6 leading-relaxed">
            Our mission is simple: to dissolve the barriers of traditional document creation. We combine cutting-edge artificial intelligence, ultra-fast local processing, and dynamic visual architectures to empower job seekers globally.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link to="/app" className="inline-flex items-center gap-2 px-8 py-3.5 bg-green-500 hover:bg-green-600 active:scale-95 transition-all rounded-full text-white font-medium shadow-md shadow-green-500/10 border border-green-400">
              <span>Create Your Resume</span>
              <ArrowRight className="size-4" />
            </Link>
            <a href="#platform-stack" className="inline-flex items-center gap-2 px-8 py-3.5 border border-slate-300 hover:bg-slate-50 active:scale-95 transition-all rounded-full text-slate-700 font-medium">
              <span>Explore Tech Stack</span>
            </a>
          </div>
        </section>

        {/* Section 2: Platform Stack Grid */}
        <section id="platform-stack" className="bg-white border-y border-slate-200/60 py-20 relative">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -z-10 size-96 bg-green-200/20 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-green-600 uppercase tracking-widest block mb-2">ENGINERING INTEGRATIONS</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">The Core Platform Architecture</h2>
              <p className="text-slate-600 mt-3">We have leveraged best-in-class APIs and algorithms to build an ultra-fast, bulletproof career studio.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1: Gemini 2.5 Flash */}
              <div className="group bg-gradient-to-b from-slate-50 to-white hover:from-white hover:to-white border border-slate-200/80 hover:border-green-300 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/5 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-bl-full translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <div className="inline-flex p-3 bg-green-50 text-green-600 rounded-2xl mb-6 group-hover:bg-green-500 group-hover:text-white transition-colors duration-300">
                    <Cpu className="size-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-green-700 transition-colors">Gemini 2.5 Flash Optimized</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Harness advanced AI text generators optimized via Gemini 2.5. Instantly translate profiles, produce dynamic job summaries, and autocomplete job description bullet points matching international ATS algorithms.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>Generative Content API</span>
                  <span className="px-2 py-0.5 rounded bg-green-50 text-green-700 font-semibold uppercase">Active</span>
                </div>
              </div>

              {/* Card 2: In-Browser PDF Parser */}
              <div className="group bg-gradient-to-b from-slate-50 to-white hover:from-white hover:to-white border border-slate-200/80 hover:border-green-300 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/5 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <div className="inline-flex p-3 bg-emerald-50 text-emerald-600 rounded-2xl mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                    <FileText className="size-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">In-Browser PDF Extract</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    No backend lag or cold-starts. Upload an existing PDF resume to securely extract text blocks locally inside your browser, mapping names, positions, experience lists, and educational milestones within milliseconds.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>Client-Side Streams</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold uppercase font-mono">100% Client</span>
                </div>
              </div>

              {/* Card 3: ImageKit CDN Scaling */}
              <div className="group bg-gradient-to-b from-slate-50 to-white hover:from-white hover:to-white border border-slate-200/80 hover:border-green-300 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/5 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-bl-full translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-300" />
                <div>
                  <div className="inline-flex p-3 bg-teal-50 text-teal-600 rounded-2xl mb-6 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                    <Camera className="size-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors">ImageKit Media Crop</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Upload profile photos with automated cloud scaling. We integrate ImageKit CDN image compression, face-detection smart focus cropping, and real-time background removal triggers for highly professional headshots.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span>Dynamic CDN Resizing</span>
                  <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-700 font-semibold uppercase">CDN Host</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Creator Card Spotlight */}
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest block mb-2">BEHIND THE CODE</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Meet the Engineer</h2>
            <p className="text-slate-600 mt-3">A dedicated developer building state-of-the-art web architectures.</p>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-3xl shadow-lg p-6 sm:p-12 relative overflow-hidden">
            {/* Elegant glowing background layer */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-green-500/10 rounded-full blur-[60px]" />
            <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-emerald-500/5 rounded-full blur-[80px]" />

            <div className="grid lg:grid-cols-12 gap-10 items-center relative z-10">
              {/* Creator Image Area */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative group">
                  {/* Decorative glowing gradient ring */}
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-green-500 via-emerald-400 to-teal-500 opacity-60 blur group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt" />
                  
                  {/* Modern Tech Profile Card */}
                  <div className="relative w-64 h-64 rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between overflow-hidden shadow-2xl text-white">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/20 rounded-bl-full flex items-center justify-center translate-x-2 -translate-y-2">
                      <Flame className="size-8 text-green-400 translate-x-1 -translate-y-1 animate-bounce" />
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="size-3.5 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Lead Architect</span>
                    </div>

                    <div>
                      <h4 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-green-300 bg-clip-text text-transparent">
                        Abhranil Dutta
                      </h4>
                      <p className="text-xs text-green-400 font-mono mt-1 font-semibold">Full Stack Developer</p>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
                      <span>Kolkata, India</span>
                      <span>v2.5.0</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Creator Biography Area */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className="text-3xl font-extrabold text-slate-900">Abhranil Dutta</h3>
                  <p className="text-green-600 font-medium text-sm mt-1 flex items-center gap-2">
                    <Layers className="size-4" />
                    Full-Stack Engineer & Generative AI Systems Designer
                  </p>
                </div>

                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  Hi! I'm **Abhranil Dutta**, a passionate developer dedicated to creating stunning, premium digital products. I specialize in the modern MERN stack combined with Tailwind CSS, Next.js, Redux architectures, and robust integrations with GenAI frameworks.
                </p>
                
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  This platform was built to demonstrate how standard resume pipelines can be completely automated through smart API configurations. By utilizing ImageKit, PDF processing libraries, and Gemini's models, we deliver beautiful outcomes with simple workflows.
                </p>

                {/* Social Connect List */}
                <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider pr-2">CONNECT:</span>
                  
                  <a 
                    href="https://github.com/Abhranil2004" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100 hover:border-slate-300 transition text-sm font-medium"
                  >
                    <Github className="size-4 text-slate-800" />
                    <span>GitHub</span>
                  </a>

                  <a 
                    href="https://www.linkedin.com/in/abhranil-dutta" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 border border-blue-100 text-blue-700 hover:text-blue-900 hover:bg-blue-100 hover:border-blue-200 transition text-sm font-medium"
                  >
                    <Linkedin className="size-4 text-blue-600" />
                    <span>LinkedIn</span>
                  </a>

                  <a 
                    href="https://x.com/abhranil17" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-50 border border-sky-100 text-sky-700 hover:text-sky-900 hover:bg-sky-100 hover:border-sky-200 transition text-sm font-medium"
                  >
                    <Twitter className="size-4 text-sky-500" />
                    <span>Twitter / X</span>
                  </a>

                  <a 
                    href="https://medium.com/@abhranildutta1903" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 hover:text-amber-900 hover:bg-amber-100 hover:border-amber-200 transition text-sm font-medium"
                  >
                    <Globe className="size-4 text-amber-600" />
                    <span>Medium Blog</span>
                  </a>

                  <a 
                    href="mailto:abhranildutta.official@gmail.com" 
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-50 border border-green-100 text-green-700 hover:text-green-900 hover:bg-green-100 hover:border-green-200 transition text-sm font-medium"
                  >
                    <Mail className="size-4 text-green-600" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Mini Call to Action Banner */}
        <section className="bg-gradient-to-br from-green-900 to-slate-900 text-white py-16 px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-[80px]" />

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-3xl font-extrabold tracking-tight">Ready to supercharge your career?</h2>
            <p className="text-green-200 mt-3 max-w-xl mx-auto text-sm sm:text-base">
              Create a free account today to design elegant resumes, analyze them with our built-in rules, and download standard print-ready layouts.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link to="/app?state=register" className="px-8 py-3 bg-green-500 hover:bg-green-600 active:scale-95 transition rounded-full text-white font-semibold">
                Get Started Free
              </Link>
              <Link to="/" className="px-8 py-3 border border-slate-700 hover:bg-slate-800 active:scale-95 transition rounded-full text-white font-semibold">
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Standard Footer */}
      <Footer />
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>
    </div>
  )
}

export default About
