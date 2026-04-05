const stats = [
  { label: 'Projects Built', value: '2+' },
  { label: 'Months Interned', value: '2' },
  { label: 'Technologies', value: '10+' },
]

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade">
          <p className="font-inter text-cyan-400 text-sm font-medium tracking-widest uppercase mb-2">About</p>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-16">
            Who I Am
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="section-fade">
            <p className="font-inter text-slate-400 text-base leading-relaxed mb-5">
              I'm a MERN stack developer from Bengaluru, with hands-on experience building full-stack web
              applications. I enjoy turning ideas into working products — from designing clean UIs to
              wiring up secure backend APIs.
            </p>
            <p className="font-inter text-slate-400 text-base leading-relaxed mb-5">
              I completed my internship at <span className="text-slate-200 font-medium">Tekzow</span>, where
              I built responsive landing pages and worked in a real team environment. My flagship project is
              a <span className="text-cyan-400 font-medium">full-stack Notes App</span> — a MERN application
              with JWT authentication, complete CRUD, and a responsive Bootstrap UI.
            </p>
            <p className="font-inter text-slate-400 text-base leading-relaxed">
              Currently pursuing my BCA at East Point Group of Institutions (2022–2025) and eager to join a
              growth-oriented engineering team where I can contribute and level up.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:velanvels1125@gmail.com"
                className="inline-flex items-center gap-2 font-inter text-sm text-cyan-400 border border-cyan-400/40 px-4 py-2 rounded-lg hover:bg-cyan-400/10 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                velanvels1125@gmail.com
              </a>
              <span className="inline-flex items-center gap-2 font-inter text-sm text-slate-400 border border-slate-700 px-4 py-2 rounded-lg">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Bengaluru, India
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="section-fade">
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-[#162032] border border-white/5 rounded-xl p-5 text-center hover:border-cyan-400/30 transition-colors duration-300"
                >
                  <div className="font-poppins font-bold text-3xl text-cyan-400 mb-1">{s.value}</div>
                  <div className="font-inter text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div className="bg-[#162032] border border-white/5 rounded-xl p-6 hover:border-cyan-400/20 transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-white text-sm">Bachelor of Computer Applications</h3>
                  <p className="font-inter text-slate-400 text-sm mt-0.5">East Point Group of Institutions</p>
                  <p className="font-inter text-slate-500 text-xs mt-1">Bengaluru · 2022 – 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}