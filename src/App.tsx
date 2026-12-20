import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutAndPrograms } from './components/AboutAndPrograms';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFC] text-slate-900">
      <Header />
      <main className="flex-1">
        <Hero />
        <AboutAndPrograms />
        <AnnouncementsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
