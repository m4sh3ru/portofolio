import Reveal from './Reveal'

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className = '',
  titleClassName = '',
  descriptionClassName = '',
}) {
  return (
    <div className={className}>
      <Reveal>
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          <span className="text-accent-strong">{index}</span>
          <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      </Reveal>

      <Reveal delay={0.06}>
        <h2
          className={`mt-5 text-balance font-display text-[clamp(2.3rem,5.4vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em] ${titleClassName}`}
        >
          {title}
        </h2>
      </Reveal>

      {description ? (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-[15px] ${descriptionClassName}`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  )
}
