"use client";

import { useState } from "react";
import { IntroductionSection } from "../IntroductionSection";
import { CosmicField } from "../CosmicField";
import { ProjectsSection } from "../ProjectsSection";
import { AboutSection } from "../AboutSection";
import { StacksSection } from "../StacksSection";
import { ContactSection } from "../ContactSection";

export const HomeContent = () => {
  const [cosmicPaused, setCosmicPaused] = useState(false);
  return <>
    <CosmicField paused={cosmicPaused} />
    <IntroductionSection cosmicPaused={cosmicPaused} onToggleCosmicMotion={() => setCosmicPaused(value => !value)} />
    <ProjectsSection />
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="content-wrap about-layout">
        <AboutSection />
        <StacksSection />
      </div>
    </section>
    <ContactSection />
  </>;
};
