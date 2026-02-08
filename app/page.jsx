import Nav from './components/Nav';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Section from './components/Section';
import Card from './components/Card';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import AnimateOnScroll from './components/AnimateOnScroll';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'UrbanPulse — Smart City Intelligence Platform',
  description:
    'UrbanPulse transforms cities into responsive, efficient ecosystems using IoT sensors, AI analytics, and real-time data visualization. Built by Mohan using AI-assisted development.',
};

const features = [
  {
    icon: '🚦',
    title: 'Intelligent Traffic Management',
    description:
      'AI-powered traffic flow optimization that reduces congestion by up to 25%, using real-time sensor data and predictive modeling to adapt signal timing dynamically.',
    stats: { value: '25%', label: 'less congestion' },
  },
  {
    icon: '⚡',
    title: 'Smart Energy Grid',
    description:
      'Adaptive power distribution networks that balance supply and demand in real-time, integrating renewable sources and reducing energy waste by 30%.',
    stats: { value: '30%', label: 'energy saved' },
  },
  {
    icon: '🛡️',
    title: 'Public Safety Network',
    description:
      'Integrated emergency response systems with predictive analytics, automated incident detection, and coordinated dispatch for faster response times.',
    stats: { value: '40%', label: 'faster response' },
  },
  {
    icon: '🌿',
    title: 'Environmental Monitoring',
    description:
      'Comprehensive air quality, noise pollution, and water quality monitoring with AI-driven alerts and actionable recommendations for healthier cities.',
    stats: { value: '22%', label: 'lower emissions' },
  },
  {
    icon: '🏗️',
    title: 'Infrastructure Analytics',
    description:
      'Predictive maintenance for bridges, roads, and utilities using IoT sensors and machine learning to prevent failures before they occur.',
    stats: { value: '$4.2M', label: 'saved annually' },
  },
  {
    icon: '📊',
    title: 'City Data Platform',
    description:
      'Unified dashboard bringing together data from thousands of sensors, providing city leaders with real-time insights for evidence-based decision making.',
    stats: { value: '10K+', label: 'data points/sec' },
  },
];

const howItWorks = [
  {
    step: '01',
    title: 'Sense',
    description:
      'Thousands of IoT sensors deployed across the city collect real-time data on traffic flow, air quality, energy usage, and infrastructure health.',
    icon: '📡',
  },
  {
    step: '02',
    title: 'Analyze',
    description:
      'Our AI engine processes millions of data points per second, identifying patterns, predicting issues, and generating actionable insights.',
    icon: '🧠',
  },
  {
    step: '03',
    title: 'Act',
    description:
      'Automated systems respond instantly — adjusting traffic signals, rerouting energy, alerting maintenance crews — while dashboards inform city leaders.',
    icon: '⚙️',
  },
  {
    step: '04',
    title: 'Evolve',
    description:
      'Machine learning models continuously improve, adapting to seasonal changes, growth patterns, and new urban challenges for ever-smarter cities.',
    icon: '📈',
  },
];

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        {/* ===== Hero Section ===== */}
        <Hero
          badge="Next-Generation Urban Intelligence"
          title="Building Cities That"
          titleHighlight="Think, Adapt & Thrive"
          subtitle="UrbanPulse uses IoT sensors, AI analytics, and real-time data visualization to transform urban infrastructure into responsive, efficient ecosystems — making cities safer, greener, and smarter for millions."
          primaryCTA={{ label: 'Explore Solutions', href: '/solutions' }}
          secondaryCTA={{ label: 'View Dashboard', href: '/dashboard' }}
        >
          {/* Hero Stats Bar */}
          <div className="mt-16 animate-fade-in-up stagger-5">
            <div className="glass inline-flex flex-wrap items-center justify-center gap-8 md:gap-12 px-8 py-5">
              {[
                { value: '150+', label: 'Cities Connected' },
                { value: '10M+', label: 'Citizens Served' },
                { value: '99.9%', label: 'Uptime' },
                { value: '24/7', label: 'Monitoring' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-heading font-bold text-lg text-white">{s.value}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Hero>

        {/* ===== Stats Section ===== */}
        <Section
          badge="Impact In Numbers"
          title="Driving Measurable Urban Transformation"
          subtitle="Our platform delivers quantifiable improvements across every dimension of urban life, backed by research from leading institutions."
          background="gradient"
        >
          <Stats />
        </Section>

        {/* ===== Features Section ===== */}
        <Section
          id="features"
          badge="Core Capabilities"
          title="Intelligent Solutions for Every Urban Challenge"
          subtitle="Six integrated modules working together to create a unified smart city ecosystem, powered by AI and real-time data."
          background="dots"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Card
                key={f.title}
                icon={f.icon}
                title={f.title}
                description={f.description}
                stats={f.stats}
                href="/solutions"
                delay={i * 0.1}
              />
            ))}
          </div>
        </Section>

        {/* ===== How It Works Section ===== */}
        <Section
          badge="Our Process"
          title="How UrbanPulse Works"
          subtitle="A continuous cycle of sensing, analyzing, acting, and evolving that makes cities smarter every single day."
          background="grid"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <AnimateOnScroll key={step.step} animation="fade-in-up" delay={i * 0.12}>
                <div className="relative glass p-7 text-center group hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-400">
                  {/* Step number */}
                  <span className="absolute -top-3 -right-3 w-10 h-10 rounded-xl bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary text-xs font-bold font-heading">
                    {step.step}
                  </span>
                  {/* Icon */}
                  <div className="text-4xl mb-5">{step.icon}</div>
                  <h3 className="font-heading font-semibold text-h4 text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-body-sm leading-relaxed">
                    {step.description}
                  </p>
                  {/* Connector line */}
                  {i < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-gradient-to-r from-secondary/40 to-transparent" />
                  )}
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </Section>

        {/* ===== City Image Section ===== */}
        <Section background="gradient">
          <AnimateOnScroll animation="scale-in">
            <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] shadow-glow-lg">
              <Image
                src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=1400&q=80"
                alt="Aerial view of a smart city at night with illuminated infrastructure showing connected urban systems"
                width={1400}
                height={600}
                className="w-full h-[300px] md:h-[450px] object-cover"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                <h3 className="font-heading text-h3 text-white mb-3">
                  The City That Never Stops Learning
                </h3>
                <p className="text-gray-300 text-body max-w-xl mb-5">
                  Every data point makes the system smarter. Every optimization improves the next.
                  UrbanPulse creates a virtuous cycle of urban intelligence.
                </p>
                <Link href="/about" className="btn-secondary !px-6 !py-2.5 text-sm">
                  Learn Our Story
                </Link>
              </div>
            </div>
          </AnimateOnScroll>
        </Section>

        {/* ===== Testimonials Section ===== */}
        <Section
          badge="Trusted Worldwide"
          title="What City Leaders Say"
          subtitle="UrbanPulse is trusted by urban planners, municipal leaders, and technology officers across the globe."
          background="default"
        >
          <Testimonials />
        </Section>

        {/* ===== CTA Section ===== */}
        <Section background="gradient">
          <AnimateOnScroll animation="scale-in">
            <div className="relative glass-strong p-10 md:p-16 text-center overflow-hidden">
              {/* Background orbs */}
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]" />
              <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-[80px]" />

              <div className="relative">
                <h2 className="font-heading text-h2 md:text-h1 text-white mb-4">
                  Ready to Make Your City{' '}
                  <span className="gradient-text">Smarter?</span>
                </h2>
                <p className="text-gray-400 text-body-lg max-w-xl mx-auto mb-8">
                  Join 150+ cities worldwide already using UrbanPulse to build safer, 
                  greener, and more efficient urban environments.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/contact" className="btn-accent">
                    Start Your Smart City Journey
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link href="/dashboard" className="btn-secondary">
                    Explore Live Dashboard
                  </Link>
                </div>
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
