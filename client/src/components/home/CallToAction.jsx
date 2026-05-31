import React from 'react'
import { Link } from 'react-router-dom'
import { Mail, Linkedin, Twitter, Github, ChevronRight } from 'lucide-react'

const CallToAction = () => {
  return (
    <div id='cta' className='border-y border-dashed border-slate-200 w-full max-w-5xl mx-auto px-10 sm:px-16 mt-28 scroll-mt-28'>
      <div className="flex flex-col lg:flex-row text-center lg:text-left items-stretch justify-between gap-12 px-3 md:px-10 border-x border-dashed border-slate-200 py-16 sm:py-20 -mt-10 -mb-10 w-full">
        {/* Left Side: Get Started Panel */}
        <div className="flex-grow flex flex-col justify-between items-center lg:items-start gap-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">Ready to Land Your Dream Job?</h2>
            <p className="text-slate-500 text-sm max-w-md leading-relaxed">Build an ATS-optimized, high-fidelity resume with AI assistance and standalone hosting in under 5 minutes.</p>
          </div>
          <Link to="/app" className="inline-flex items-center gap-2 rounded-full py-3 px-8 bg-green-600 hover:bg-green-700 active:scale-95 transition-all text-white font-semibold shadow-sm ring-1 ring-green-400">
            <span>Create Your Resume</span>
            <ChevronRight className="size-4" />
          </Link>
        </div>

        {/* Right Side: Professional Contact Card */}
        <div className="w-full lg:max-w-sm flex flex-col justify-between bg-slate-100/70 border border-slate-200/80 rounded-3xl p-6 sm:p-8 text-left shadow-sm relative overflow-hidden">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] bg-green-100 text-green-700 rounded-full px-2.5 py-0.5 font-bold uppercase tracking-wider">Contact Info</span>
              <h3 className="text-lg font-bold text-slate-900 mt-2">Get in Touch</h3>
              <p className="text-slate-500 text-xs">Reach out directly via email or check my developer profiles.</p>
            </div>
            
            <div className="space-y-3 pt-2">
              <a href="mailto:abhranildutta.official@gmail.com" className="flex items-center gap-2 text-slate-700 hover:text-green-600 text-sm transition-colors duration-200 font-medium break-all">
                <Mail className="size-4 text-slate-400 shrink-0" />
                <span>abhranildutta.official@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200/60 flex gap-3">
            <a href="https://github.com/Abhranil2004" target="_blank" rel="noreferrer" className="p-2.5 bg-white border border-slate-200/80 hover:border-slate-300 text-slate-500 hover:text-slate-800 rounded-xl transition-all shadow-sm" title="GitHub">
              <Github className="size-4" />
            </a>
            <a href="https://www.linkedin.com/in/abhranil-dutta" target="_blank" rel="noreferrer" className="p-2.5 bg-white border border-slate-200/80 hover:border-slate-300 text-slate-500 hover:text-slate-800 rounded-xl transition-all shadow-sm" title="LinkedIn">
              <Linkedin className="size-4" />
            </a>
            <a href="https://x.com/abhranil17" target="_blank" rel="noreferrer" className="p-2.5 bg-white border border-slate-200/80 hover:border-slate-300 text-slate-500 hover:text-slate-800 rounded-xl transition-all shadow-sm" title="Twitter / X">
              <Twitter className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CallToAction
