import ParticleBackground from '@/components/ParticleBackground';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MissionBrief from '@/components/MissionBrief';
import CommunitySection from '@/components/CommunitySection';
import Domains from '@/components/Domains';
import Eligibility from '@/components/Eligibility';
import RegistrationForm from '@/components/RegistrationForm';
import Footer from '@/components/Footer';
import { DomainProvider } from '@/context/DomainContext';

const Index = () => {
  return (
    <DomainProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        {/* Particle background */}
        <ParticleBackground />
        
        {/* Navigation */}
        <Navbar />
        
        {/* Main content */}
        <main>
          <Hero />
          <MissionBrief />
          <CommunitySection />
          <Domains />
          <Eligibility />
          <RegistrationForm />
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </DomainProvider>
  );
};

export default Index;
