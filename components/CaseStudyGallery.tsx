"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    eyebrow: "Before",
    title: "The previous storefront experience",
    image:
      "/images/case-studies/b2b-commerce/before-storefront.png",
    alt: "Previous B2B storefront before the redesign",
    description:
      "The earlier experience did not clearly surface the customer-specific structure already happening behind the scenes. Navigation, merchandising, and the storefront experience had room to better reflect how customers actually purchased.",
  },
  {
    eyebrow: "After",
    title: "A more customer-specific entry point",
    image:
      "/images/case-studies/b2b-commerce/after-homepage.png",
    alt: "Updated homepage showing customer-specific branding",
    description:
      "The updated homepage could reflect the signed-in customer's company relationship and provide a more relevant entry point into the commerce experience.",
  },
  {
    eyebrow: "After",
    title: "A clearer path into the catalog",
    image:
      "/images/case-studies/b2b-commerce/after-shop.png",
    alt: "Updated B2B shop experience",
    description:
      "The storefront was redesigned to make product discovery, merchandising, and purchasing easier while still respecting the pricing, assortment, and visibility rules underneath it.",
  },
];

export default function CaseStudyGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const isOpen = activeIndex !== null;

  const closeGallery = () => setActiveIndex(null);

  const showPrevious = () => {
    if (activeIndex === null) return;

    setActiveIndex(
      activeIndex === 0 ? slides.length - 1 : activeIndex - 1
    );
  };

  const showNext = () => {
    if (activeIndex === null) return;

    setActiveIndex(
      activeIndex === slides.length - 1 ? 0 : activeIndex + 1
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex]);

  return (
    <>
      <div className="case-gallery-preview">
        {slides.map((slide, index) => (
          <button
            type="button"
            className="case-gallery-card"
            key={slide.title}
            onClick={() => setActiveIndex(index)}
            aria-label={`Open ${slide.title}`}
          >
            <div className="case-gallery-image">
              <Image
                src={slide.image}
                alt=""
                fill
                sizes="(max-width: 700px) 100vw, 33vw"
              />

              <div className="case-gallery-tag">
                <span>0{index + 1}</span>
                <strong>{slide.eyebrow}</strong>
              </div>
              <span className="case-gallery-open">
                View
              </span>
            </div>

          </button>
        ))}
      </div>

      {isOpen && activeIndex !== null && (
        <div
          className="case-gallery-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Before and after project gallery"
        >
          <button
            className="case-gallery-backdrop"
            onClick={closeGallery}
            aria-label="Close gallery"
          />

          <div className="case-gallery-modal-inner">
            <button
              type="button"
              className="case-gallery-close"
              onClick={closeGallery}
              aria-label="Close gallery"
            >
              ×
            </button>

            <div className="case-gallery-stage">
              <div className="case-gallery-stage-image">
                <Image
                  src={slides[activeIndex].image}
                  alt={slides[activeIndex].alt}
                  fill
                  sizes="70vw"
                  priority
                />
              </div>

              <div className="case-gallery-controls">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous image"
                >
                  ←
                </button>

                <span>
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(slides.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                >
                  →
                </button>
              </div>
            </div>

            <aside className="case-gallery-panel">
              <div className="kicker">
                {slides[activeIndex].eyebrow}
              </div>

              <h3>{slides[activeIndex].title}</h3>

              <p>{slides[activeIndex].description}</p>

              <div className="case-gallery-panel-index">
                {slides.map((slide, index) => (
                  <button
                    type="button"
                    key={slide.title}
                    className={
                      activeIndex === index ? "active" : ""
                    }
                    onClick={() => setActiveIndex(index)}
                  >
                    0{index + 1}
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}