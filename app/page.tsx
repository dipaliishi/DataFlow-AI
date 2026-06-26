import Navbar from '@/app/components/Navbar';
import Hero from '@/app/components/Hero';
import TrustedCompanies from '@/app/components/TrustedCompanies';
import AIPlayground from '@/app/components/interactive/AIPlayground';
import Features from '@/app/components/Features';
import AnalyticsDashboard from '@/app/components/interactive/AnalyticsDashboard';
import Integrations from '@/app/components/interactive/Integrations';
import Workflow from '@/app/components/Workflow';
import AutomationStudio from '@/app/components/interactive/AutomationStudio';
import SystemHealth from '@/app/components/interactive/SystemHealth';
import PerformanceSimulator from '@/app/components/interactive/PerformanceSimulator';
import Pricing from '@/app/components/Pricing';
import ROICalculator from '@/app/components/interactive/ROICalculator';
import ArchitectureVisualizer from '@/app/components/interactive/ArchitectureVisualizer';
import Stats from '@/app/components/Stats';
import Testimonials from '@/app/components/Testimonials';
import FAQ from '@/app/components/FAQ';
import CTA from '@/app/components/CTA';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <TrustedCompanies />
        <AIPlayground />
        <Features />
        <AnalyticsDashboard />
        <Integrations />
        <Workflow />
        <AutomationStudio />
        <SystemHealth />
        <PerformanceSimulator />
        <ROICalculator />
        <Pricing />
        <Stats />
        <Testimonials />
        <ArchitectureVisualizer />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
