const mainProject = {
  title: 'Full-Stack Notes App',
  description:
    'A complete MERN stack notes application with create, edit, delete, and search functionality. Secured with JWT-based user authentication and a fully responsive Bootstrap UI.',
  stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'Bootstrap'],
  liveUrl: 'https://paperclip-pkwu.onrender.com',
  highlights: [
    'End-to-end CRUD workflow with search functionality',
    'JWT authentication with protected MongoDB storage',
    'Fully responsive across mobile and desktop',
    'RESTful APIs with clean frontend-backend separation',
  ],
}


export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#0d1628]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade">
          <p className="font-inter text-cyan-400 text-sm font-medium tracking-widest uppercase mb-2">Projects</p>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-4">
            What I've Built
          </h2>
          <p className="font-inter text-slate-400 text-base mb-16 max-w-xl">
            A selection of projects that demonstrate my full-stack capabilities.
          </p>
        </div>

        {/* Featured Project */}
        <div className="section-fade mb-8">
          <div className="relative bg-[#162032] border border-cyan-400/20 rounded-2xl p-8 md:p-10 cyan-glow overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-400/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="font-inter text-xs bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 px-3 py-1 rounded-full">
                  ⭐ Featured Project
                </span>
              </div>

              <h3 className="font-poppins font-bold text-2xl md:text-3xl text-white mb-4">
                {mainProject.title}
              </h3>
              <p className="font-inter text-slate-400 text-base leading-relaxed mb-6 max-w-2xl">
                {mainProject.description}
              </p>

              {/* Highlights */}
              <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                {mainProject.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3 font-inter text-sm text-slate-400">
                    <span className="text-cyan-400 flex-shrink-0">✓</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-8">
                {mainProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-inter text-xs text-slate-300 bg-slate-700/50 border border-white/5 px-3 py-1.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href={mainProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-poppins font-semibold text-sm bg-cyan-400 text-navy px-5 py-2.5 rounded-lg hover:bg-cyan-300 transition-all duration-200 hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
                <a
                  href="https://github.com/velan74/Paperless"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-poppins font-semibold text-sm border border-slate-600 text-slate-300 px-5 py-2.5 rounded-lg hover:border-slate-500 transition-all duration-200 hover:scale-105"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        
       
      </div>
    </section>
  )
}