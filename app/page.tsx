import { AiDAVision } from '@/components/AiDAVision';
import { ChannelsSection } from '@/components/ChannelsSection';
import { ForRestaurants } from '@/components/ForRestaurants';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { LeadForm } from '@/components/LeadForm';
import { SiteFooter } from '@/components/SiteFooter';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-earth">
      <Hero />
      <ChannelsSection />
      <ForRestaurants />
      <HowItWorks />
      <AiDAVision />
      <LeadForm />
      <SiteFooter />
    </main>
  );
}
