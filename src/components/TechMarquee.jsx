const techStack = [
  'Laravel',
  'PHP',
  'MySQL',
  'HTML5',
  'CSS3',
  'JavaScript',
  'ReactJS',
  'ExpressJS',
  'Tailwind CSS',
  'REST API',
  'Git',
]

export default function TechMarquee() {
  return (
    <div
      className="relative overflow-hidden border-b border-line bg-bg-soft/60 py-4 sm:py-5"
      aria-hidden="true"
    >
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((duplicate) => (
            <div key={duplicate} className="flex shrink-0 items-center">
              {techStack.map((tech, index) => (
                <div key={`${duplicate}-${tech}`} className="flex items-center">
                  <span
                    className={`whitespace-nowrap px-4 font-display text-[clamp(1.45rem,2.9vw,2.3rem)] font-medium tracking-[-0.035em] sm:px-6 ${
                      index % 2 === 1 ? 'text-outline' : 'text-ink'
                    }`}
                  >
                    {tech}
                  </span>
                  <span className="text-[clamp(0.9rem,1.6vw,1.2rem)] text-accent">✳</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
