import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Form from '../components/Form';
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
import AnimateOnScroll from '../components/AnimateOnScroll';

export const metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the UrbanPulse team to discuss smart city solutions, request a demo, or start your urban intelligence journey. Built by Mohan using AI-assisted development.',
};

const contactInfo = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@urbanpulse.city',
    href: 'mailto:hello@urbanpulse.city',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    label: 'Location',
    value: 'Global (Remote-First)',
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    label: 'Response Time',
    value: 'Within 24 hours',
    href: null,
  },
];

const faqItems = [
  {
    question: 'How long does a typical UrbanPulse deployment take?',
    answer:
      'A pilot deployment in a single district typically takes 8–12 weeks, including sensor installation, platform configuration, and AI model training. Full city-wide deployment ranges from 6–18 months depending on city size and infrastructure complexity.',
  },
  {
    question: 'Does UrbanPulse work with existing city infrastructure?',
    answer:
      'Absolutely. Our platform is designed to integrate with legacy systems including existing traffic controllers, SCADA systems, and city databases. We use open standards and provide custom adapters for seamless integration without ripping and replacing.',
  },
  {
    question: 'How does UrbanPulse protect citizen privacy?',
    answer:
      'Privacy is foundational. All sensor data is anonymized at the edge before transmission. We use differential privacy techniques, never store personally identifiable information, and comply with GDPR, CCPA, and local data protection regulations.',
  },
  {
    question: 'What kind of ROI can cities expect?',
    answer:
      'Cities typically see 200–400% ROI within the first two years through reduced energy costs, lower maintenance expenses, decreased congestion-related economic losses, and improved emergency response efficiency.',
  },
];

export default function Contact() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        {/* ===== Hero ===== */}
        <Hero
          badge="Get In Touch"
          title="Let's Build a"
          titleHighlight="Smarter City Together"
          subtitle="Whether you're a city official, urban planner, or technology partner — we'd love to hear about your smart city vision and explore how UrbanPulse can help bring it to life."
        />

        {/* ===== Contact Form + Info ===== */}
        <Section background="gradient">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimateOnScroll animation="fade-in-left">
                <div>
                  <h2 className="font-heading text-h3 text-white mb-4">
                    Reach Out
                  </h2>
                  <p className="text-gray-400 text-body leading-relaxed mb-8">
                    Fill out the form and our team will get back to you within 24 hours. 
                    For urgent inquiries, reach us directly via email.
                  </p>

                  {/* Contact details */}
                  <div className="space-y-5 mb-10">
                    {contactInfo.map((info) => (
                      <div key={info.label} className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
                          {info.icon}
                        </div>
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-wider">{info.label}</p>
                          {info.href ? (
                            <a href={info.href} className="text-white text-sm font-medium hover:text-secondary transition-colors">
                              {info.value}
                            </a>
                          ) : (
                            <p className="text-white text-sm font-medium">{info.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick links */}
                  <div className="glass p-6">
                    <h3 className="font-heading font-semibold text-white text-sm mb-3">Developer</h3>
                    <div className="flex gap-3">
                      <a
                        href="https://github.com/mohanprasath-dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] 
                          text-gray-400 text-sm hover:text-secondary hover:border-secondary/30 transition-all"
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
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.04] border border-white/[0.08] 
                          text-gray-400 text-sm hover:text-secondary hover:border-secondary/30 transition-all"
                      >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                        LinkedIn
                      </a>
                    </div>
                    <p className="text-gray-500 text-xs mt-4 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      Built by Mohan using AI-assisted development
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <AnimateOnScroll animation="fade-in-right" delay={0.15}>
                <div className="glass-strong p-8 md:p-10">
                  <h2 className="font-heading text-h4 text-white mb-2">Send Us a Message</h2>
                  <p className="text-gray-400 text-sm mb-8">
                    All fields marked with <span className="text-error">*</span> are required.
                  </p>
                  <Form />
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </Section>

        {/* ===== FAQ Section ===== */}
        <Section
          badge="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Quick answers to the most common questions about UrbanPulse deployment, integration, and capabilities."
          background="dots"
        >
          <div className="max-w-3xl mx-auto space-y-4">
            {faqItems.map((faq, i) => (
              <AnimateOnScroll key={i} animation="fade-in-up" delay={i * 0.1}>
                <details className="group glass overflow-hidden" open={i === 0}>
                  <summary className="flex items-center justify-between cursor-pointer p-6 text-white font-heading font-semibold text-body list-none hover:text-secondary transition-colors">
                    {faq.question}
                    <svg
                      className="w-5 h-5 text-gray-500 transform group-open:rotate-180 transition-transform duration-300 flex-shrink-0 ml-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6 text-gray-400 text-body-sm leading-relaxed border-t border-white/[0.06] pt-4">
                    {faq.answer}
                  </div>
                </details>
              </AnimateOnScroll>
            ))}
          </div>
        </Section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
