const resumeSections = [
  {
    label: 'Experience',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2" />
      </svg>
    ),
    items: ['Web Developer Intern — Tekzow (Jan–Feb 2025)'],
  },
  {
    label: 'Education',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    items: ['BCA — East Point Group of Institutions (2022–2025)'],
  },
  {
    label: 'Projects',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    items: ['Full-Stack Notes App (MERN + JWT)'],
  },
  {
    label: 'Skills',
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    items: ['React · Node.js · MongoDB · Express · JWT · Git'],
  },
]

export default function Resume() {
  return (
    <section id="resume" className="py-24 bg-[#0d1628]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade">
          <p className="font-inter text-cyan-400 text-sm font-medium tracking-widest uppercase mb-2">Resume</p>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-4">
            My Resume
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start section-fade">

          {/* Preview Card */}
        
          {/* Right side — CTA */}
          <div className="flex flex-col justify-center gap-8">
            <div>
              <h3 className="font-poppins font-semibold text-xl text-white mb-3">
                Ready to collaborate?
              </h3>
              <p className="font-inter text-slate-400 text-base leading-relaxed">
                Download my resume to get the full picture — my experience, skills, projects, and education
                all in one clean PDF. Feel free to reach out after.
              </p>
            </div>

            
         

            {/* Download button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/Velan_K_Resume.pdf"
                download="Velan_K_Resume.pdf"
                className="inline-flex items-center justify-center gap-3 font-poppins font-semibold bg-cyan-400 text-navy px-7 py-3.5 rounded-xl hover:bg-cyan-300 transition-all duration-200 hover:scale-105 group"
              >
                <svg
                  className="w-5 h-5 group-hover:translate-y-0.5 transition-transform duration-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>

              <a
                href="mailto:velanvels1125@gmail.com"
                className="inline-flex items-center justify-center gap-2 font-poppins font-semibold text-sm border border-slate-600 text-slate-300 px-6 py-3.5 rounded-xl hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-200 hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Me Instead
              </a>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  )
}