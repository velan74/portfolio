export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade text-center max-w-2xl mx-auto">
          <p className="font-inter text-cyan-400 text-sm font-medium tracking-widest uppercase mb-2">Contact</p>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-5">
            Let's Work Together
          </h2>
          <p className="font-inter text-slate-400 text-base leading-relaxed mb-12">
            I'm currently open to full-time opportunities and freelance projects. Whether you have a role in mind or
            just want to say hi — my inbox is open.
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-12">
            <a
              href="mailto:velanvels1125@gmail.com"
              className="group bg-[#162032] border border-white/5 rounded-xl p-6 hover:border-cyan-400/30 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors text-cyan-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="font-inter text-xs text-slate-500">Email</span>
              <span className="font-inter text-sm text-slate-300 break-all">velanvels1125@gmail.com</span>
            </a>

            <a
              href="https://www.linkedin.com/in/velan1712k/"
              target="_blank"
              rel="noreferrer"
              className="group bg-[#162032] border border-white/5 rounded-xl p-6 hover:border-cyan-400/30 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors text-cyan-400">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <span className="font-inter text-xs text-slate-500">LinkedIn</span>
              <span className="font-inter text-sm text-slate-300">linkedin.com/in/velan</span>
            </a>

            <a
              href="tel:+916381587256"
              className="group bg-[#162032] border border-white/5 rounded-xl p-6 hover:border-cyan-400/30 hover:scale-[1.02] transition-all duration-300 flex flex-col items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors text-cyan-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <span className="font-inter text-xs text-slate-500">Phone</span>
              <span className="font-inter text-sm text-slate-300">+91 6381587256</span>
            </a>
          </div>

          <a
            href="mailto:velanvels1125@gmail.com"
            className="inline-flex items-center gap-2 font-poppins font-semibold bg-cyan-400 text-navy px-8 py-3.5 rounded-xl hover:bg-cyan-300 transition-all duration-200 hover:scale-105"
          >
            Send Me an Email
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}