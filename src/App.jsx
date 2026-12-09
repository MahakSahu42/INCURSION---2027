import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import ParticleField from './components/ParticleField';
import MultiverseBackdrop from './components/MultiverseBackdrop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Themes from './components/Themes';
import Guidelines from './components/Guidelines';
import Timeline from './components/Timeline';
import Team from './components/Team';
import Sponsors from './components/Sponsors';
import Contact from './components/Contact';
import Footer from './components/Footer';
import RegistrationModal from './components/RegistrationModal';

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function AppShell() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#07080D] text-slate-100">
      <MultiverseBackdrop pathname={location.pathname} />
      <ParticleField />
      <Navbar onRegisterClick={() => setRegisterOpen(true)} />

      <main className="relative z-20 flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route
              path="/home"
              element={
                <PageTransition>
                  <Hero onRegisterClick={() => setRegisterOpen(true)} />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <About />
                </PageTransition>
              }
            />
            <Route
              path="/themes"
              element={
                <PageTransition>
                  <Themes onRegisterClick={() => setRegisterOpen(true)} />
                </PageTransition>
              }
            />
            <Route
              path="/guidelines"
              element={
                <PageTransition>
                  <Guidelines />
                </PageTransition>
              }
            />
            <Route
              path="/timeline"
              element={
                <PageTransition>
                  <Timeline />
                </PageTransition>
              }
            />
            <Route
              path="/team"
              element={
                <PageTransition>
                  <Team />
                </PageTransition>
              }
            />
            <Route
              path="/sponsors"
              element={
                <PageTransition>
                  <Sponsors />
                </PageTransition>
              }
            />
            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />

      <RegistrationModal
        isOpen={registerOpen}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
