import Nav from '../components/Nav';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Section from '../components/Section';
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
import AnimateOnScroll from '../components/AnimateOnScroll';
import Link from 'next/link';

export const metadata = {
  title: 'City Dashboard',
  description:
    'Explore UrbanPulse\'s real-time city intelligence dashboard with live metrics on traffic flow, energy consumption, air quality, and public safety. Built by Mohan using AI-assisted development.',
};

const liveMetrics = [
  {
    label: 'Active Sensors',
    value: '12,847',
    change: '+124',
    trend: 'up',
    icon: '📡',
    color: 'text-secondary',
    bg: 'bg-secondary/10 border-secondary/20',
  },
  {
    label: 'Traffic Flow Score',
    value: '87/100',
    change: '+5',
    trend: 'up',
    icon: '🚦',
    color: 'text-accent',
    bg: 'bg-accent/10 border-accent/20',
  },
  {
    label: 'Energy Efficiency',
    value: '94.2%',
    change: '+1.8%',
    trend: 'up',
    icon: '⚡',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10 border-yellow-400/20',
  },
  {
    label: 'Air Quality Index',
    value: '42 (Good)',
    change: '-8',
    trend: 'down',
    icon: '🌿',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/10 border-emerald-400/20',
  },
  {
    label: 'Response Time',
    value: '4.2 min',
    change: '-0.8',
    trend: 'down',
    icon: '🛡️',
    color: 'text-rose-400',
    bg: 'bg-rose-400/10 border-rose-400/20',
  },
  {
    label: 'Citizens Served',
    value: '2.4M',
    change: '+15K',
    trend: 'up',
    icon: '👥',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10 border-purple-400/20',
  },
];

const trafficZones = [
  { zone: 'Downtown Core', flow: 82, status: 'Moderate', color: 'bg-yellow-400' },
  { zone: 'North Highway', flow: 95, status: 'Optimal', color: 'bg-accent' },
  { zone: 'Industrial East', flow: 71, status: 'Heavy', color: 'bg-orange-400' },
  { zone: 'University District', flow: 88, status: 'Good', color: 'bg-secondary' },
  { zone: 'Harbor Bridge', flow: 64, status: 'Congested', color: 'bg-rose-400' },
  { zone: 'Tech Corridor', flow: 91, status: 'Optimal', color: 'bg-accent' },
];

const energyBreakdown = [
  { source: 'Solar', percentage: 34, color: 'bg-yellow-400' },
  { source: 'Wind', percentage: 22, color: 'bg-secondary' },
  { source: 'Natural Gas', percentage: 28, color: 'bg-orange-400' },
  { source: 'Hydro', percentage: 11, color: 'bg-cyan-400' },
  { source: 'Battery Storage', percentage: 5, color: 'bg-purple-400' },
];

const recentAlerts = [
  {
    time: '2 min ago',
    type: 'Traffic',
    message: 'Signal optimization applied on 5th Avenue — congestion reduced by 18%',
    severity: 'info',
  },
  {
    time: '8 min ago',
    type: 'Energy',
    message: 'Solar output peak detected — grid shifted to renewable priority mode',
    severity: 'success',
  },
  {
    time: '15 min ago',
    type: 'Environment',
    message: 'PM2.5 levels elevated in District 7 — automated alert sent to residents',
    severity: 'warning',
  },
  {
    time: '23 min ago',
    type: 'Safety',
    message: 'Emergency response completed in Harbor area — 3.8 min response time',
    severity: 'info',
  },
  {
    time: '41 min ago',
    type: 'Infrastructure',
    message: 'Predictive maintenance flagged water main on Oak Street — crew dispatched',
    severity: 'warning',
  },
];

const severityColors = {
  info: 'bg-secondary/20 text-secondary border-secondary/30',
  success: 'bg-accent/20 text-accent border-accent/30',
  warning: 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30',
  error: 'bg-rose-400/20 text-rose-400 border-rose-400/30',
};

export default function Dashboard() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        {/* ===== Hero ===== */}
        <Hero
          badge="Live Intelligence"
          title="City Dashboard"
          titleHighlight="Real-Time Insights"
          subtitle="A comprehensive overview of urban health metrics, sensor data, and AI-driven insights — updated continuously from thousands of data points across the city."
          primaryCTA={{ label: 'Explore Solutions', href: '/solutions' }}
          secondaryCTA={{ label: 'Contact Us', href: '/contact' }}
        />

        {/* ===== Live Metrics Grid ===== */}
        <Section
          badge="Key Metrics"
          title="City Vital Signs"
          subtitle="Real-time performance indicators from across the UrbanPulse sensor network, providing an at-a-glance view of city health."
          background="gradient"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {liveMetrics.map((metric, i) => (
              <AnimateOnScroll key={metric.label} animation="fade-in-up" delay={i * 0.08}>
                <div className="glass p-6 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-400 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center text-xl ${metric.bg}`}>
                      {metric.icon}
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                      metric.trend === 'up' ? 'bg-accent/10 text-accent' : 'bg-secondary/10 text-secondary'
                    }`}>
                      {metric.trend === 'up' ? '↑' : '↓'} {metric.change}
                    </span>
                  </div>
                  <p className={`font-heading font-bold text-2xl mb-1 ${metric.color} group-hover:scale-105 transition-transform duration-300 origin-left`}>
                    {metric.value}
                  </p>
                  <p className="text-gray-500 text-sm">{metric.label}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </Section>

        {/* ===== Traffic Monitoring ===== */}
        <Section
          badge="Traffic Intelligence"
          title="Zone-by-Zone Traffic Flow"
          subtitle="Real-time traffic flow scores across major city zones. Higher scores indicate smoother, more efficient traffic movement."
          background="dots"
        >
          <div className="max-w-4xl mx-auto space-y-4">
            {trafficZones.map((zone, i) => (
              <AnimateOnScroll key={zone.zone} animation="fade-in-left" delay={i * 0.08}>
                <div className="glass p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-white/[0.06] transition-all duration-300">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-heading font-semibold text-white text-sm">
                        {zone.zone}
                      </h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        zone.flow >= 90 ? 'bg-accent/20 text-accent' :
                        zone.flow >= 80 ? 'bg-secondary/20 text-secondary' :
                        zone.flow >= 70 ? 'bg-yellow-400/20 text-yellow-400' :
                        'bg-rose-400/20 text-rose-400'
                      }`}>
                        {zone.status}
                      </span>
                    </div>
                    <div className="relative h-2.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ${zone.color}`}
                        style={{ width: `${zone.flow}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right sm:w-20">
                    <p className="font-heading font-bold text-xl text-white">{zone.flow}</p>
                    <p className="text-gray-500 text-xs">/ 100</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </Section>

        {/* ===== Energy Grid ===== */}
        <Section
          badge="Energy Intelligence"
          title="Power Source Distribution"
          subtitle="Real-time breakdown of the city's energy mix, optimized by AI to maximize renewable usage and minimize carbon footprint."
          background="grid"
        >
          <div className="max-w-3xl mx-auto">
            <AnimateOnScroll animation="scale-in">
              <div className="glass p-8">
                {/* Stacked bar */}
                <div className="flex h-8 rounded-xl overflow-hidden mb-6">
                  {energyBreakdown.map((source) => (
                    <div
                      key={source.source}
                      className={`${source.color} transition-all duration-700 relative group`}
                      style={{ width: `${source.percentage}%` }}
                    >
                      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-dark-950 opacity-0 group-hover:opacity-100 transition-opacity">
                        {source.percentage}%
                      </span>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {energyBreakdown.map((source) => (
                    <div key={source.source} className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-sm ${source.color}`} />
                      <div>
                        <p className="text-white text-xs font-medium">{source.source}</p>
                        <p className="text-gray-500 text-xs">{source.percentage}%</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary stats */}
                <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/[0.06]">
                  <div className="text-center">
                    <p className="font-heading font-bold text-2xl text-accent">56%</p>
                    <p className="text-gray-500 text-xs mt-1">Renewable Sources</p>
                  </div>
                  <div className="text-center">
                    <p className="font-heading font-bold text-2xl text-secondary">847 MW</p>
                    <p className="text-gray-500 text-xs mt-1">Current Demand</p>
                  </div>
                  <div className="text-center">
                    <p className="font-heading font-bold text-2xl text-yellow-400">94.2%</p>
                    <p className="text-gray-500 text-xs mt-1">Grid Efficiency</p>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </Section>

        {/* ===== Alert Feed ===== */}
        <Section
          badge="System Activity"
          title="Recent AI Actions & Alerts"
          subtitle="A live feed of automated decisions, optimizations, and alerts generated by the UrbanPulse intelligence engine."
          background="gradient"
        >
          <div className="max-w-3xl mx-auto space-y-3">
            {recentAlerts.map((alert, i) => (
              <AnimateOnScroll key={i} animation="fade-in-up" delay={i * 0.08}>
                <div className="glass p-5 flex items-start gap-4 hover:bg-white/[0.06] transition-all duration-300">
                  <span className={`flex-shrink-0 px-2.5 py-1 rounded-lg border text-xs font-semibold ${severityColors[alert.severity]}`}>
                    {alert.type}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-300 text-sm leading-relaxed">{alert.message}</p>
                  </div>
                  <span className="flex-shrink-0 text-gray-600 text-xs whitespace-nowrap">{alert.time}</span>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          {/* Dashboard CTA */}
          <AnimateOnScroll animation="fade-in-up" delay={0.5}>
            <div className="text-center mt-12">
              <p className="text-gray-500 text-sm mb-6">
                This is a demonstration dashboard. In production, all data updates in real-time from live city sensors.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn-primary">
                  Request Live Access
                </Link>
                <Link href="/solutions" className="btn-secondary">
                  Explore Solutions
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
