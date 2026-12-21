"use client";

import { useCallback, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SmoothScrollProvider, useSmoothScroll } from "./SmoothScrollProvider";
import { CustomCursor } from "./CustomCursor";
import { SystemLoader } from "./SystemLoader";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ExperienceSection } from "./ExperienceSection";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";
import { AchievementsEducationSection } from "./AchievementsEducationSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

gsap.registerPlugin(ScrollTrigger);

function HomeContent() {
  const [heroReady, setHeroReady] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const { scrollTo } = useSmoothScroll();

  const handleLoaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleReplayLoader = useCallback(() => {
    setHeroReady(false);
    setReplayNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!heroReady) return;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (window.location.hash) {
        scrollTo(window.location.hash, { immediate: true });
      }
    });
    return () => cancelAnimationFrame(id);
  }, [heroReady, scrollTo]);

  return (
    <>
      <CustomCursor />
      <SystemLoader
        key={replayNonce}
        onComplete={handleLoaderComplete}
        forceReplay={replayNonce > 0}
      />
      <Navbar onReplayLoader={handleReplayLoader} />
      <main>
        <HeroSection ready={heroReady} />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsEducationSection />
        <ContactSection />
      </main>
      <Footer onReplayLoader={handleReplayLoader} />
    </>
  );
}

export function HomeClient() {
  return (
    <SmoothScrollProvider>
      <HomeContent />
    </SmoothScrollProvider>
  );
}
