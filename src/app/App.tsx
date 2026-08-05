import { Hero } from './components/Hero';
import { Header } from './components/Header';
import { ValueProposition } from './components/ValueProposition';
import { Services } from './components/Services';
import { SocialProof } from './components/SocialProof';
import { Process } from './components/Process';
import { GlobalReach } from './components/GlobalReach';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div id="home">
        <Hero />
      </div>
      <ValueProposition />
      <div id="services">
        <Services />
      </div>
      <div id="testimonials">
        <SocialProof />
      </div>
      <div id="process">
        <Process />
      </div>
      <GlobalReach />
      <ContactForm />
      <Footer />
    </div>
  );
}