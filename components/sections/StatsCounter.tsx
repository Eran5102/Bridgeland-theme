'use client';

import { useEffect, useRef, useState } from 'react';
import { FileText, TrendingUp, Award } from 'lucide-react';

interface Stat {
  icon: React.ReactNode;
  target: number;
  prefix: string;
  suffix: string;
  label: string;
  description: string;
}

const stats: Stat[] = [
  {
    icon: <FileText className="w-10 h-10 text-white mb-3" />,
    target: 200,
    prefix: '',
    suffix: '+',
    label: 'Valuations Completed',
    description: 'Professional 409A and business valuations delivered',
  },
  {
    icon: <TrendingUp className="w-10 h-10 text-white mb-3" />,
    target: 2,
    prefix: '$',
    suffix: 'B+',
    label: 'Assets Valued',
    description: 'Total enterprise value analyzed and assessed',
  },
  {
    icon: <Award className="w-10 h-10 text-white mb-3" />,
    target: 15,
    prefix: '',
    suffix: '+',
    label: 'Years Experience',
    description: 'Investment banking and financial advisory expertise',
  },
];

function useCountUp(target: number, animate: boolean, duration = 2000) {
  const [value, setValue] = useState(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!animate) return;

    let start: number | null = null;

    function step(timestamp: number) {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 2);
      setValue(Math.floor(eased * target));
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    }

    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [animate, target, duration]);

  return value;
}

function StatItem({
  stat,
  animate,
  delay,
}: {
  stat: Stat;
  animate: boolean;
  delay: number;
}) {
  const [startAnim, setStartAnim] = useState(false);

  useEffect(() => {
    if (!animate) return;
    const timer = setTimeout(() => setStartAnim(true), delay);
    return () => clearTimeout(timer);
  }, [animate, delay]);

  const count = useCountUp(stat.target, startAnim);

  return (
    <div className="text-center">
      <div className="flex justify-center">{stat.icon}</div>
      <div className="text-5xl sm:text-6xl font-bold text-white mb-2">
        {stat.prefix}
        <span>{count}</span>
        {stat.suffix}
      </div>
      <h4 className="text-xl font-semibold text-white mb-2">{stat.label}</h4>
      <p className="text-white/75 text-sm">{stat.description}</p>
    </div>
  );
}

export default function StatsCounter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimate(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -50px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-20"
      style={{ background: 'linear-gradient(135deg, #800000 0%, #600000 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gold mb-3 font-serif">
            Our Track Record
          </h2>
          <p className="text-lg text-white/75">
            Delivering exceptional results for companies worldwide
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 text-center">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} animate={animate} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}
