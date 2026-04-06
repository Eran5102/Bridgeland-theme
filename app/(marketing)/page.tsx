import type { Metadata } from 'next';
import HeroSection from '@/components/sections/HeroSection';
import StatsCounter from '@/components/sections/StatsCounter';
import ServiceCards from '@/components/sections/ServiceCards';
import ClientLogosCarousel from '@/components/sections/ClientLogosCarousel';
import ProcessTimeline from '@/components/sections/ProcessTimeline';
import TestimonialCarousel from '@/components/sections/TestimonialCarousel';
import CTASection from '@/components/sections/CTASection';

export const metadata: Metadata = {
  title: 'Bridgeland Advisors | Expert 409A Valuations & Financial Advisory',
  description:
    'Expert 409A valuations and strategic financial advisory by Eran Ben Avi. Fast, compliant, audit-ready valuations for startups and growth companies. 14-day turnaround guaranteed.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsCounter />
      <ServiceCards />
      <ClientLogosCarousel />
      <ProcessTimeline />
      <TestimonialCarousel />
      <CTASection />
    </>
  );
}
