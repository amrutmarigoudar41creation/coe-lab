import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collaboration from './components/Collaboration';
import Stats from './components/Stats';
import OurProjects from './components/OurProjects';
import Applications from './components/Applications';
import Management from './components/Management';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import VoiceAssistant from './components/VoiceAssistant';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-slate-800 antialiased">
        <Navbar />
        <Hero />
        <Collaboration />
        <Stats />
        <OurProjects />
        <Applications />
        <Management />
        <CTA />
        <Footer />
        <AIChatbot />
        <VoiceAssistant />
      </div>
    </LanguageProvider>
  );
}

export default App;
