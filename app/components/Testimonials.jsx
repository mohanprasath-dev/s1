import AnimateOnScroll from './AnimateOnScroll';

const testimonials = [
  {
    quote:
      'UrbanPulse transformed our city\'s traffic management. We saw a 30% reduction in congestion within six months of deployment. The AI-driven insights are genuinely actionable.',
    name: 'Dr. Sarah Chen',
    role: 'Director of Urban Planning, Metro Singapore',
    avatar: 'SC',
  },
  {
    quote:
      'The real-time environmental monitoring gave us the data we needed to reduce our city\'s carbon footprint by 22%. This platform is a game-changer for sustainable urban development.',
    name: 'Anders Johansson',
    role: 'Smart City Program Lead, Stockholm',
    avatar: 'AJ',
  },
  {
    quote:
      'Integrating UrbanPulse with our existing infrastructure was seamless. The predictive maintenance alerts alone saved us $4.2 million in emergency repairs last year.',
    name: 'Priya Mehta',
    role: 'Chief Technology Officer, Pune Municipal Corp',
    avatar: 'PM',
  },
];

export default function Testimonials() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {testimonials.map((t, i) => (
        <AnimateOnScroll key={t.name} animation="fade-in-up" delay={i * 0.15}>
          <div className="glass p-8 h-full flex flex-col group hover:bg-white/[0.06] transition-all duration-400">
            {/* Quote icon */}
            <svg
              className="w-10 h-10 text-secondary/30 mb-5 group-hover:text-secondary/50 transition-colors duration-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10H0z" />
            </svg>

            {/* Quote text */}
            <blockquote className="text-gray-300 text-body-sm leading-relaxed flex-1 mb-6">
              &ldquo;{t.quote}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-3 pt-5 border-t border-white/[0.06]">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-dark-950 text-xs font-bold">
                {t.avatar}
              </div>
              <div>
                <p className="text-white text-sm font-semibold">{t.name}</p>
                <p className="text-gray-500 text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        </AnimateOnScroll>
      ))}
    </div>
  );
}
