'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function PortfolioShell() {
  const [cvToastVisible, setCvToastVisible] = useState(false);
  const [contactSubject, setContactSubject] = useState<string>('');
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(()=>{
    const initAOS = async()=>{
      await import("aos")
      AOS.init({
        duration:1000,
        easing:"ease",
        once:true,
        anchorPlacement:"top-bottom"
      })
    }

    initAOS()
  },[])

  const handleDownloadCv = () => {
    const link = document.createElement('a');
    link.href = '/files/cv.pdf';
    link.download = 'Mohamed_Afridh_CV.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setCvToastVisible(true);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setCvToastVisible(false);
    }, 4000);
  };

  const handleRequestDemo = (projectTitle: string) => {
    setContactSubject(`Live Demo Inquiry: ${projectTitle}`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onDownloadCv={handleDownloadCv} />

      <main className="flex-1 pt-[72px]">
        <HeroSection />
        <AboutSection onDownloadResume={handleDownloadCv} />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection onRequestDemo={handleRequestDemo} />
        <ContactSection
          subject={contactSubject}
          onSubjectChange={setContactSubject}
        />
      </main>

      <Footer />

      {cvToastVisible && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 max-w-sm p-4 rounded-lg bg-surface-container-high border border-primary/50 text-on-surface flex items-center gap-3 shadow-xl"
        >
          <CheckCircle2
            className="w-5 h-5 text-primary shrink-0"
            aria-hidden="true"
          />
          <p className="font-body text-[13px] leading-[20px] text-on-surface">
            Downloading <span className="text-primary font-medium">Mohamed_Afridh_CV.pdf</span>.
          </p>
        </div>
      )}
    </div>
  );
}
