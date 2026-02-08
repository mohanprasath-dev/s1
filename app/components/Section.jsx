import AnimateOnScroll from './AnimateOnScroll';

export default function Section({
  id,
  title,
  subtitle,
  badge,
  children,
  className = '',
  background = 'default',
  align = 'center',
}) {
  const backgrounds = {
    default: 'bg-dark-950',
    alt: 'bg-dark-900/50',
    grid: 'bg-dark-950 bg-grid',
    dots: 'bg-dark-950 bg-dots',
    gradient: 'bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950',
  };

  const alignments = {
    center: 'text-center mx-auto',
    left: 'text-left',
  };

  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 overflow-hidden ${backgrounds[background]} ${className}`}
    >
      <div className="section-container relative">
        {/* Section Header */}
        {(badge || title || subtitle) && (
          <div className={`max-w-3xl mb-14 ${alignments[align]}`}>
            {badge && (
              <AnimateOnScroll animation="fade-in-down">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full 
                  bg-secondary/10 border border-secondary/20 text-secondary text-xs font-semibold uppercase tracking-wider mb-4">
                  {badge}
                </span>
              </AnimateOnScroll>
            )}

            {title && (
              <AnimateOnScroll animation="fade-in-up" delay={0.1}>
                <h2 className="font-heading text-h2 md:text-h1 text-white mb-4">
                  {title}
                </h2>
              </AnimateOnScroll>
            )}

            {subtitle && (
              <AnimateOnScroll animation="fade-in-up" delay={0.2}>
                <p className="text-body-lg text-gray-400 max-w-2xl mx-auto">
                  {subtitle}
                </p>
              </AnimateOnScroll>
            )}
          </div>
        )}

        {/* Section Content */}
        {children}
      </div>
    </section>
  );
}
