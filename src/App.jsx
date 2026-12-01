import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import OverviewSection from './components/OverviewSection';
import PacketFlowSimulator from './components/PacketFlowSimulator';
import Part2BuildCliSection from './components/Part2BuildCliSection';
import ServerRoutingSection from './components/ServerRoutingSection';
import SshGuideSection from './components/SshGuideSection';
import TopologyAndVlanSection from './components/TopologyAndVlanSection';
import VerificationSection from './components/VerificationSection';

export default function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="bg-page-grid min-h-screen bg-[#EAF0F6] text-[#0F172A] transition-colors duration-200 dark:bg-[#070B14] dark:text-[#E2E8F0]">
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
      <main>
        <HeroSection />
        <OverviewSection />
        <TopologyAndVlanSection />
        <ServerRoutingSection />
        <PacketFlowSimulator />
        <Part2BuildCliSection />
        <VerificationSection />
        <SshGuideSection />
      </main>
      <Footer />
    </div>
  );
}
