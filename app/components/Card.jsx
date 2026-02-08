import AnimateOnScroll from './AnimateOnScroll';

export default function Card({
  icon,
  title,
  description,
  stats,
  href,
  delay = 0,
  variant = 'default',
  className = '',
}) {
  const variants = {
    default: 'glass hover:bg-white/[0.06]',
    accent: 'glass gradient-border hover:bg-white/[0.06]',
    solid: 'bg-secondary/10 border border-secondary/20 hover:bg-secondary/15',
  };

  const Wrapper = href ? 'a' : 'div';

  return (
    <AnimateOnScroll animation="fade-in-up" delay={delay}>
      <Wrapper
        {...(href ? { href, target: href.startsWith('http') ? '_blank' : undefined, rel: href.startsWith('http') ? 'noopener noreferrer' : undefined } : {})}
        className={`block p-7 rounded-2xl transition-all duration-400 group
          shadow-card hover:shadow-card-hover hover:-translate-y-1
          ${variants[variant]} ${className}
          ${href ? 'cursor-pointer' : ''}`}
      >
        {/* Icon */}
        {icon && (
          <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 
            flex items-center justify-center mb-5 
            group-hover:bg-secondary/20 group-hover:scale-110
            transition-all duration-300">
            <span className="text-secondary text-xl">{icon}</span>
          </div>
        )}

        {/* Title */}
        {title && (
          <h3 className="font-heading font-semibold text-h5 text-white mb-3 group-hover:text-secondary transition-colors duration-300">
            {title}
          </h3>
        )}

        {/* Description */}
        {description && (
          <p className="text-gray-400 text-body-sm leading-relaxed">
            {description}
          </p>
        )}

        {/* Stats */}
        {stats && (
          <div className="mt-5 pt-5 border-t border-white/[0.06] flex items-center gap-2">
            <span className="text-accent font-heading font-bold text-2xl">{stats.value}</span>
            <span className="text-gray-500 text-sm">{stats.label}</span>
          </div>
        )}

        {/* Arrow for linked cards */}
        {href && (
          <div className="mt-5 flex items-center gap-2 text-secondary text-sm font-medium 
            opacity-0 translate-x-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
            Learn more
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        )}
      </Wrapper>
    </AnimateOnScroll>
  );
}
