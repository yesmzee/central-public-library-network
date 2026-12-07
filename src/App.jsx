import { useEffect, useState } from 'react';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import Part1OrgSection from './components/Part1OrgSection';
import Part2BuildCliSection from './components/Part2BuildCliSection';
import Part2DesignSection from './components/Part2DesignSection';
import Part3OsiTcpSection from './components/Part3OsiTcpSection';
import Part4SubnettingSection from './components/Part4SubnettingSection';
import Part5RoutingSection from './components/Part5RoutingSection';
import Part6SecuritySection from './components/Part6SecuritySection';
import Part7WirelessSection from './components/Part7WirelessSection';
import Part8FutureSection from './components/Part8FutureSection';
import SshGuideSection from './components/SshGuideSection';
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
        <Part1OrgSection />
        <Part2DesignSection />
        <Part3OsiTcpSection />
        <Part4SubnettingSection />
        <Part5RoutingSection />
        <Part6SecuritySection />
        <Part7WirelessSection />
        <Part8FutureSection />
        <Part2BuildCliSection />
        <VerificationSection />
        <SshGuideSection />
      </main>
      <Footer />
    </div>
  );
}
