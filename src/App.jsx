import Ring3D from './views/components/Ring3D';
import MainLayout from './views/layout/MainLayout';
import Navbar from './views/layout/Navbar';
import HeroSection from './views/sections/HeroSection';
import HealthIntelligence from './views/sections/HealthIntelligence';
import FitnessSection from './views/sections/FitnessSection';
import WomenHealth from './views/sections/WomenHealth';
import NeoCircle from './views/sections/NeoCircle';
import PrivacySection from './views/sections/PrivacySection';
import InvestorSection from './views/sections/InvestorSection';

function App() {
  return (
    <MainLayout>
      <Ring3D />
      <Navbar />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection />
        <HealthIntelligence />
        <FitnessSection />
        <WomenHealth />
        <NeoCircle />
        <PrivacySection />
        <InvestorSection />
      </main>
    </MainLayout>
  );
}

export default App;
