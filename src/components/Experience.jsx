const experiences = [
  {
    role: 'Web Developer Intern',
    company: 'Tekzow',
    period: 'Jan 2025 – Feb 2025',
    type: 'Internship',
    highlights: [
      'Built and delivered multiple responsive landing pages using HTML, CSS, and JavaScript, meeting design specs provided by the team.',
      'Worked with SQL for basic data handling tasks and collaborated in a team development workflow.',
      'Participated in code reviews and debugging sessions, improving code quality and learning production standards.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-fade">
          <p className="font-inter text-cyan-400 text-sm font-medium tracking-widest uppercase mb-2">Experience</p>
          <h2 className="font-poppins font-bold text-3xl md:text-4xl text-white mb-16">
            Work History
          </h2>
        </div>

        <div className="relative section-fade">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-[180px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/50 via-cyan-400/10 to-transparent hidden md:block" />

          {experiences.map((exp, i) => (
            <div key={i} className="md:flex gap-8 mb-12">
              {/* Date column */}
              <div className="md:w-[180px] flex-shrink-0 mb-4 md:mb-0 md:text-right">
                <span className="font-inter text-sm text-slate-500">{exp.period}</span>
              </div>

              {/* Dot */}
              <div className="hidden md:flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-cyan-400 border-2 border-navy mt-0.5 relative z-10" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="bg-[#162032] border border-white/5 rounded-xl p-6 hover:border-cyan-400/20 transition-colors duration-300">
                  <div className="flex flex-wrap items-center gap-3 mb-1">
                    <h3 className="font-poppins font-semibold text-white text-lg">{exp.role}</h3>
                    <span className="font-inter text-xs bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 px-2 py-0.5 rounded">
                      {exp.type}
                    </span>
                  </div>
                  <p className="font-inter text-cyan-400/80 text-sm mb-5">{exp.company}</p>
                  <ul className="space-y-3">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex gap-3 font-inter text-sm text-slate-400">
                        <span className="text-cyan-400 mt-0.5 flex-shrink-0">›</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}

          {/* Education row */}
          
        </div>
      </div>
    </section>
  )
}