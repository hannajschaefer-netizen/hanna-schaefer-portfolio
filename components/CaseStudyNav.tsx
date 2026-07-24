"use client";

import { useEffect, useState } from "react";

type CaseSection = {
  id: string;
  number: string;
  label: string;
};

type CaseStudyNavProps = {
  sections: CaseSection[];
};

export default function CaseStudyNav({
  sections,
}: CaseStudyNavProps) {
  const [activeSection, setActiveSection] = useState("situation");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean) as HTMLElement[];

    if (!sectionElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);

        if (visibleEntries.length > 0) {
          const closest = visibleEntries.sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          )[0];

          setActiveSection(closest.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    );

    sectionElements.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      const firstSection = sectionElements[0];
      const lastSection = sectionElements[sectionElements.length - 1];

      const viewportMiddle = window.scrollY + window.innerHeight * 0.5;

      const start = firstSection.offsetTop;
      const end = lastSection.offsetTop + lastSection.offsetHeight;

      setVisible(viewportMiddle >= start && viewportMiddle <= end);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`case-sticky-nav ${visible ? "is-visible" : ""}`}
      aria-label="Case study sections"
    >
      {sections.map((section) => {
        const isActive = activeSection === section.id;

        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={isActive ? "active" : ""}
            aria-current={isActive ? "location" : undefined}
          >
            <span className="case-nav-number">{section.number}</span>

            <span className="case-nav-label">
              {section.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}