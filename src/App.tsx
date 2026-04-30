import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';
import DemoSection from './components/DemoSection';
import VideoTool from './components/VideoProcessor';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Footer from './components/FooterNew';
import Loader from './components/Loader';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff', position: 'relative' }}>
      <Loader />
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <DemoSection />
        <VideoTool />
        <Features />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
