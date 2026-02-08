import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Card from '../components/Card';
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
import AnimateOnScroll from '../components/AnimateOnScroll';
import Image from 'next/image';

export const metadata = {
  title: 'About UrbanPulse',
  description:
    'Learn about UrbanPulse\'s mission to transform cities through AI-powered intelligence, IoT sensors, and data-driven urban planning. Built by Mohan using AI-assisted development.',
};

const values = [
  {
    icon: '🎯',
    title: 'Data-Driven Decisions',
    description:
      'Every recommendation, every optimization, every alert is grounded in real-time data from thousands of urban sensors — no guesswork, only evidence.',
  },
  {
    icon: '🤝',
    title: 'Human-Centered Design',
    description:
      'Technology should serve people, not the other way around. Our platform is built with citizens\' quality of life as the ultimate metric of success.',
  },
  {
    icon: '🌱',
    title: 'Sustainable by Default',
    description:
      'Environmental sustainability is baked into every algorithm. From energy optimization to emission reduction, our solutions prioritize the planet.',
  },
  {
    icon: '🔒',
    title: 'Privacy & Security First',
    description:
      'All urban data is anonymized, encrypted, and processed with the highest security standards. We prove that smart cities don\'t require surveillance cities.',
  },
  {
    icon: '🔓',
    title: 'Open & Interoperable',
    description:
      'Built on open standards, our platform integrates seamlessly with existing city systems — from legacy traffic controllers to modern cloud infrastructure.',
  },
  {
    icon: '📐',
    title: 'Scalable Architecture',
    description:
      'Whether monitoring a district or an entire metropolis, UrbanPulse scales linearly. Start small, think big, and grow with your city\'s ambitions.',
  },
];

const timeline = [
  {
    year: '2020',
    title: 'The Vision Begins',
    description: 'UrbanPulse founded with a mission to democratize smart city technology, making AI-driven urban intelligence accessible to cities of all sizes.',
  },
  {
    year: '2021',
    title: 'First City Deployment',
    description: 'Pilot program launched in partnership with three mid-sized cities, deploying 5,000 IoT sensors and proving 20% traffic reduction in real conditions.',
  },
  {
    year: '2023',
    title: 'Platform V2 Launch',
    description: 'Major platform upgrade with generative AI integration, predictive maintenance, and environmental monitoring. Expanded to 50+ cities across 12 countries.',
  },
  {
    year: '2025',
    title: 'Global Scale',
    description: 'Now serving 150+ cities worldwide with over 10 million citizens benefiting daily. Recognized by the UN as a key contributor to Sustainable Development Goal 11.',
  },
];

const team = [
  {
    name: 'Mohan',
    role: 'Lead Developer & Architect',
    description: 'Full-stack engineer specializing in AI-assisted development and urban technology platforms.',
    links: {
      github: 'https://github.com/mohanprasath-dev',
      linkedin: 'https://www.linkedin.com/in/mohanprasath21/',
    },
  },
];

export default function About() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        {/* ===== Hero ===== */}
        <Hero
          badge="Our Story"
          title="Making Cities"
          titleHighlight="Intelligently Human"
          subtitle="We believe the best cities aren't just connected — they're compassionate. UrbanPulse combines cutting-edge AI with a deep commitment to improving everyday urban life for everyone."
          primaryCTA={{ label: 'View Solutions', href: '/solutions' }}
          secondaryCTA={{ label: 'Contact Us', href: '/contact' }}
        />

        {/* ===== Mission Section ===== */}
        <Section
          badge="Our Mission"
          title="Bridging the Gap Between Data and Urban Life"
          subtitle="Cities generate massive amounts of data every second. The challenge isn't collecting it — it's turning it into meaningful improvements that citizens can feel."
          background="gradient"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <AnimateOnScroll animation="fade-in-left">
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08]">
                <Image
                  src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80"
                  alt="Modern city skyline at dusk representing urban intelligence and connected infrastructure"
                  width={800}
                  height={500}
                  className="w-full h-[350px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-dark-950/80 to-transparent" />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll animation="fade-in-right" delay={0.2}>
              <div>
                <h3 className="font-heading text-h3 text-white mb-4">
                  Problem We Solve
                </h3>
                <p className="text-gray-400 text-body-lg mb-6 leading-relaxed">
                  Cities worldwide face mounting challenges with aging infrastructure, traffic congestion, 
                  energy waste, and inefficient public services that diminish quality of life for billions 
                  of urban residents.
                </p>
                <h3 className="font-heading text-h3 text-white mb-4">
                  Our Approach
                </h3>
                <p className="text-gray-400 text-body-lg leading-relaxed">
                  UrbanPulse leverages IoT sensors, AI analytics, and real-time data visualization 
                  to transform cities into responsive, efficient, and sustainable ecosystems that 
                  continuously adapt to citizens&apos; needs — learning and improving every day.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {['IoT Infrastructure', 'AI Analytics', 'Real-Time Data', 'Open Standards'].map((tag) => (
                    <span key={tag} className="px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </Section>

        {/* ===== Values Section ===== */}
        <Section
          badge="What Drives Us"
          title="Our Core Values"
          subtitle="Six guiding principles that shape every product decision, every partnership, and every line of code at UrbanPulse."
          background="dots"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <Card
                key={v.title}
                icon={v.icon}
                title={v.title}
                description={v.description}
                delay={i * 0.1}
              />
            ))}
          </div>
        </Section>

        {/* ===== Timeline Section ===== */}
        <Section
          badge="Our Journey"
          title="From Vision to Global Impact"
          subtitle="The key milestones that shaped UrbanPulse from a bold idea into a platform serving millions of citizens worldwide."
          background="grid"
        >
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, i) => (
              <AnimateOnScroll key={item.year} animation="fade-in-up" delay={i * 0.12}>
                <div className="relative flex gap-6 pb-12 last:pb-0">
                  {/* Timeline line */}
                  {i < timeline.length - 1 && (
                    <div className="absolute left-[23px] top-12 w-px h-[calc(100%-3rem)] bg-gradient-to-b from-secondary/30 to-transparent" />
                  )}
                  {/* Year dot */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/20 border border-secondary/30 flex items-center justify-center">
                    <span className="text-secondary text-xs font-bold font-heading">{item.year}</span>
                  </div>
                  {/* Content */}
                  <div className="glass p-6 flex-1 hover:bg-white/[0.06] transition-all duration-300">
                    <h3 className="font-heading font-semibold text-h5 text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-body-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </Section>

        {/* ===== AI Methodology Section ===== */}
        <Section
          badge="Our Technology"
          title="AI-Powered Urban Intelligence"
          subtitle="How we use artificial intelligence and machine learning to unlock insights that traditional analytics simply cannot provide."
          background="gradient"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Predictive Analytics',
                description: 'Our models forecast traffic patterns, energy demand, and infrastructure stress up to 72 hours in advance, allowing proactive rather than reactive management.',
                icon: '🔮',
              },
              {
                title: 'Computer Vision',
                description: 'Privacy-preserving image analysis monitors road conditions, counts pedestrian traffic, and detects infrastructure degradation — without storing personal data.',
                icon: '👁️',
              },
              {
                title: 'Natural Language Processing',
                description: 'AI analyzes citizen feedback from multiple channels, identifying emerging issues and sentiment shifts to help city officials stay connected to their communities.',
                icon: '💬',
              },
              {
                title: 'Reinforcement Learning',
                description: 'Self-optimizing systems that learn the best strategies for traffic signal timing, energy distribution, and resource allocation through continuous experimentation.',
                icon: '🔄',
              },
            ].map((item, i) => (
              <Card
                key={item.title}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={i * 0.1}
                variant="accent"
              />
            ))}
          </div>
        </Section>

        {/* ===== Developer Section ===== */}
        <Section
          badge="Built With AI"
          title="Meet the Developer"
          background="default"
        >
          <AnimateOnScroll animation="scale-in">
            <div className="max-w-2xl mx-auto glass-strong p-10 text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-dark-950 text-2xl font-bold font-heading mx-auto mb-6">
                M
              </div>
              <h3 className="font-heading text-h3 text-white mb-2">Mohan</h3>
              <p className="text-secondary text-sm font-medium mb-4">Lead Developer & Architect</p>
              <p className="text-gray-400 text-body leading-relaxed mb-6">
                Full-stack engineer passionate about leveraging AI to solve real-world urban challenges. 
                This entire platform was built using AI-assisted development, demonstrating how human 
                creativity and artificial intelligence work together to produce exceptional results.
              </p>
              <div className="flex items-center justify-center gap-4 mb-6">
                <a
                  href="https://github.com/mohanprasath-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !px-5 !py-2 text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/mohanprasath21/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !px-5 !py-2 text-sm"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
              <p className="text-gray-500 text-sm flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                This website was built by Mohan using AI-assisted development.
              </p>
            </div>
          </AnimateOnScroll>
        </Section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
