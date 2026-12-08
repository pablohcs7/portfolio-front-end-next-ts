"use client";

import { useEffect } from "react";

export const HomeImageContainer = ({ paused, onToggleMotion }: { paused: boolean; onToggleMotion: () => void }) => {
  useEffect(() => {
    document.documentElement.classList.add("js-motion");
    if (!("IntersectionObserver" in window)) return () => document.documentElement.classList.remove("js-motion");

    const elements = document.querySelectorAll<HTMLElement>(".section-heading, .visual-steps li, .visual-outcome, .about-layout, .contact-layout");
    elements.forEach((element) => element.classList.add("motion-pending"));

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in-view");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => { observer.disconnect(); document.documentElement.classList.remove("js-motion"); };
  }, []);

  return (
    <figure className={`hero-object${paused ? " is-paused" : ""}`} aria-label="Buraco negro com horizonte de eventos e pontos atraídos lentamente por ele">
      <div className="black-hole-scene">
        <div className="black-hole-halo" aria-hidden="true" />
        <div className="black-hole-lensing" aria-hidden="true" />
        <div className="black-hole-disc black-hole-disc--back" aria-hidden="true"><div className="black-hole-disc-light" /></div>
        <div className="black-hole-horizon" aria-hidden="true" />
        <button type="button" className="black-hole-hit-area" onClick={onToggleMotion}
          aria-label={paused ? "Retomar animação do buraco negro e dos pontos" : "Pausar animação do buraco negro e dos pontos"}
          title={paused ? "Retomar animação" : "Pausar animação"} />
      </div>
      <figcaption><span>WEB</span><span className="object-separator">/</span><span>MOBILE</span><span className="object-separator">/</span><span>BACKEND</span></figcaption>
    </figure>
  );
};
