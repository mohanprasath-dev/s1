import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Card from '../components/Card';
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
import AnimateOnScroll from '../components/AnimateOnScroll';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Smart City Solutions',
  description:
    'Explore UrbanPulse\'s comprehensive smart city solutions: AI-powered traffic management, smart energy grids, public safety networks, and environmental monitoring. Built by Mohan.',
};

const solutions = [
  {
    id: 'traffic',
    icon: '🚦',
    title: 'Intelligent Traffic Management',
    headline: 'AI That Keeps Your City Moving',
    description:
      'Our traffic intelligence module processes real-time data from thousands of road sensors, cameras, and connected vehicles to optimize signal timing, predict congestion, and provide dynamic routing recommendations.',
    features: [
      'Real-time adaptive signal control across city-wide intersections',
      'Predictive congestion modeling up to 2 hours in advance',
      'Emergency vehicle priority routing and preemption',
      'Integration with public transit for seamless multi-modal transport',
      'Pedestrian and cyclist safety monitoring at key junctions',
    ],
    stats: [
      { value: '25%', label: 'Less Congestion' },
      { value: '18min', label: 'Avg. Time Saved' },
      { value: '35%', label: 'Fewer Accidents' },
    ],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
    imageAlt: 'Smart traffic management system showing connected vehicles and intelligent traffic signals',
  },
  {
    id: 'energy',
    icon: '⚡',
    title: 'Smart Energy Grid',
    headline: 'Power Distribution, Reimagined',
    description:
      'Our adaptive energy platform balances power supply and demand across the entire city in real-time. By integrating renewable energy sources, battery storage, and predictive demand modeling, we reduce waste while ensuring reliable power delivery.',
    features: [
      'Real-time grid balancing with AI-driven load forecasting',
      'Solar, wind, and battery storage optimization',
      'Smart building integration for demand response programs',
      'Outage prediction and automatic fault isolation',
      'Carbon footprint tracking and reduction recommendations',
    ],
    stats: [
      { value: '30%', label: 'Energy Saved' },
      { value: '45%', label: 'More Renewables' },
      { value: '60%', label: 'Fewer Outages' },
    ],
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80',
    imageAlt: 'Modern smart energy grid with renewable power sources and digital monitoring systems',
  },
  {
    id: 'safety',
    icon: '🛡️',
    title: 'Public Safety Network',
    headline: 'Protecting Citizens, Empowering Responders',
    description:
      'Our integrated safety platform connects emergency services, surveillance systems, and citizen reporting into a single coordinated response network. AI-powered threat detection means faster identification and response to incidents.',
    features: [
      'Automated incident detection from multiple sensor types',
      'Coordinated multi-agency dispatch optimization',
      'Predictive crime analytics for proactive resource placement',
      'Real-time emergency communication to affected areas',
      'Natural disaster early warning and evacuation routing',
    ],
    stats: [
      { value: '40%', label: 'Faster Response' },
      { value: '28%', label: 'Crime Reduction' },
      { value: '95%', label: 'Detection Rate' },
    ],
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    imageAlt: 'Integrated public safety command center with real-time data visualization screens',
  },
  {
    id: 'environment',
    icon: '🌿',
    title: 'Environmental Monitoring',
    headline: 'Breathing New Life Into Urban Air',
    description:
      'Our environmental intelligence module deploys a dense network of air quality, noise, and water quality sensors across the city, providing hyperlocal data and AI-driven insights to protect public health and guide sustainability policies.',
    features: [
      'Hyperlocal air quality monitoring down to street level',
      'Noise pollution mapping and mitigation recommendations',
      'Water quality tracking across reservoirs and distribution',
      'Urban heat island detection and green space optimization',
      'Carbon emission tracking linked to traffic and industry data',
    ],
    stats: [
      { value: '22%', label: 'Lower Emissions' },
      { value: '500+', label: 'Sensor Nodes' },
      { value: '15%', label: 'Better Air Quality' },
    ],
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    imageAlt: 'Urban green infrastructure with environmental monitoring sensors measuring air and water quality',
  },
];

export default function Solutions() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        {/* ===== Hero ===== */}
        <Hero
          badge="Our Solutions"
          title="Technology That"
          titleHighlight="Powers Smarter Cities"
          subtitle="Four integrated solution modules — traffic, energy, safety, and environment — working together through a unified AI platform to transform every aspect of urban life."
          primaryCTA={{ label: 'Contact Sales', href: '/contact' }}
          secondaryCTA={{ label: 'View Dashboard', href: '/dashboard' }}
        />

        {/* ===== Solution Overview Cards ===== */}
        <Section
          badge="Solution Modules"
          title="Comprehensive Urban Intelligence"
          subtitle="Each module operates independently yet shares data and insights across the platform for truly integrated smart city management."
          background="gradient"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((s, i) => (
              <Card
                key={s.id}
                icon={s.icon}
                title={s.title}
                description={s.headline}
                href={`#${s.id}`}
                delay={i * 0.1}
                variant="accent"
              />
            ))}
          </div>
        </Section>

        {/* ===== Detailed Solutions ===== */}
        {solutions.map((solution, idx) => (
          <Section
            key={solution.id}
            id={solution.id}
            background={idx % 2 === 0 ? 'dots' : 'grid'}
          >
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${idx % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              {/* Image */}
              <AnimateOnScroll animation={idx % 2 === 0 ? 'fade-in-left' : 'fade-in-right'}>
                <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] group">
                  <Image
                    src={solution.image}
                    alt={solution.imageAlt}
                    width={800}
                    height={500}
                    className="w-full h-[320px] md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-dark-950/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex gap-4">
                    {solution.stats.map((stat) => (
                      <div key={stat.label} className="glass px-4 py-2 text-center flex-1">
                        <p className="font-heading font-bold text-accent text-lg">{stat.value}</p>
                        <p className="text-gray-400 text-xs">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimateOnScroll>

              {/* Content */}
              <AnimateOnScroll animation={idx % 2 === 0 ? 'fade-in-right' : 'fade-in-left'} delay={0.15}>
                <div>
                  <span className="text-4xl mb-4 block">{solution.icon}</span>
                  <h2 className="font-heading text-h2 text-white mb-3">{solution.title}</h2>
                  <h3 className="font-heading text-h4 gradient-text mb-5">{solution.headline}</h3>
                  <p className="text-gray-400 text-body leading-relaxed mb-8">
                    {solution.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {solution.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-gray-300 text-body-sm">
                        <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact" className="btn-primary">
                    Learn More
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </AnimateOnScroll>
            </div>
          </Section>
        ))}

        {/* ===== Integration Section ===== */}
        <Section
          badge="Unified Platform"
          title="All Modules. One Intelligence Layer."
          subtitle="The real power of UrbanPulse emerges when all four modules share data and learn from each other. Traffic data improves energy prediction. Environmental data shapes safety protocols."
          background="gradient"
        >
          <AnimateOnScroll animation="scale-in">
            <div className="glass-strong p-10 md:p-14 text-center">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                {solutions.map((s) => (
                  <div key={s.id} className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-3xl">
                      {s.icon}
                    </div>
                    <p className="text-gray-300 text-sm font-medium">{s.title.split(' ').slice(-1)[0]}</p>
                  </div>
                ))}
              </div>
              <p className="text-gray-400 text-body-lg max-w-2xl mx-auto mb-8">
                When traffic sensors detect an emergency vehicle, signals clear automatically. 
                When air quality drops, the energy grid shifts to cleaner sources. 
                When temperatures rise, green space sprinklers activate. 
                That&apos;s the power of integrated intelligence.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard" className="btn-accent">
                  See It In Action
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Request a Demo
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </Section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
