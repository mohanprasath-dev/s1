'use client';

import { useEffect, useRef, useState } from 'react';
import AnimateOnScroll from './AnimateOnScroll';

const stats = [
  {
    value: 68,
    suffix: '%',
    label: 'World population in cities by 2050',
    source: 'United Nations',
  },
  {
    value: 2.5,
    prefix: '$',
    suffix: 'T',
    label: 'Smart city investment projected by 2025',
    source: 'IDC',
  },
  {
    value: 25,
    suffix: '%',
    label: 'Reduction in commute times with AI traffic',
    source: 'McKinsey',
  },
  {
    value: 30,
    suffix: '%',
    label: 'Energy savings through smart grid tech',
    source: 'IEEE',
  },
];

function CountUpNumber({ value, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setCount(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const stepValue = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += stepValue;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(
                Number.isInteger(value)
                  ? Math.floor(current)
                  : parseFloat(current.toFixed(1))
              );
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    const el = ref.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [value]);

  return (
    <span ref={ref} className="font-heading font-bold text-h1 md:text-display gradient-text tabular-nums">
      {prefix}
      {Number.isInteger(value) ? count : count.toFixed(1)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
      {stats.map((stat, i) => (
        <AnimateOnScroll key={stat.label} animation="fade-in-up" delay={i * 0.1}>
          <div className="glass p-6 md:p-8 text-center group hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-400">
            <CountUpNumber
              value={stat.value}
              prefix={stat.prefix}
              suffix={stat.suffix}
            />
            <p className="text-gray-300 text-sm mt-3 mb-2 font-medium">
              {stat.label}
            </p>
            <p className="text-gray-600 text-xs">— {stat.source}</p>
          </div>
        </AnimateOnScroll>
      ))}
    </div>
  );
}
