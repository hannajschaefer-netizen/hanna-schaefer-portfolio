"use client";

import Image from "next/image";
import { useState } from "react";

const slides = [
  {
    image:
      "/images/case-studies/b2b-commerce/assortment-page.png",

    alt:
      "Customer-specific B2B storefront showing product assortment and pricing",

    markers: [
      {
        number: "01",
        top: "21%",
        left: "4%",
        title: "Company context",
        description:
          "The navigation experience was shaped by the signed-in customer's company relationship rather than a generic anonymous information.",
      },
      {
        number: "02",
        top: "33%",
        left: "37%",
        title: "Assortment visibility",
        description:
          "Customer assortment and webstore eligibility helped determine which products were actually available to purchase for their team.",

      },
      {
        number: "03",
        top: "77%",
        left: "76%",
        title: "Contract Pricing",
        description:
          "Displayed pricing could reflect customer-specific commercial agreements instead of a universal storefront price.",

      },
    ],
  },

  {
    image:
      "/images/case-studies/b2b-commerce/search-assortment.png",

    alt:
      "Custom B2B product search and filtering interface",

    markers: [
      {
        number: "01",
        top: "12%",
        left: "70%",
        title: "Purpose-built search",
        description:
          "Search gave customers a faster route into a large technical catalog without requiring them to navigate category structures manually.",
      },
      {
        number: "02",
        top: "29%",
        left: "15%",
        title: "Attribute filtering",
        description:
          "Facets helped buyers narrow products based on the attributes that actually mattered to their purchasing decision.",
      },
      {
        number: "03",
        top: "30%",
        left: "42%",
        title: "Relevant results",
        description:
          "Search results still respected the product and customer rules already controlling the storefront experience.",
      },
    ],
  },

  {
    image:
      "/images/case-studies/b2b-commerce/customer-page.png",

    alt:
      "Customized B2B ecommerce login experience",

    markers: [
      {
        number: "01",
        top: "34%",
        left: "39%",
        title: "Branded entry point",
        description:
          "The login experience could provide a more recognizable and intentional entry into the customer's commerce environment.",
      },
      {
        number: "02",
        top: "66%",
        left: "72%",
        title: "Assigned rep identification",
        description:
          "Page logic automatically updated display data based on ERP integrity, reducing the need for redundant data and manual tasking.",
      },
    ],
  },
];

export default function CustomerCommerceSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const activeSlide = slides[activeIndex];

  const previousSlide = () => {
    setDirection("prev");

    setActiveIndex((current) =>
      current === 0 ? slides.length - 1 : current - 1
    );
  };

  const nextSlide = () => {
    setDirection("next");

    setActiveIndex((current) =>
      current === slides.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="customer-commerce-slider">

      <div className="case-customer-feature">

        {/* IMAGE SIDE */}
        <div className="case-customer-visual">
          <figure className="case-annotated-shot">
            <div className="case-shot-frame case-shot-frame-annotated">

              <div
                className="case-slide-image"
                key={activeIndex}
              >
                <Image
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  fill
                  sizes="(max-width: 850px) 100vw, 55vw"
                />

                {activeSlide.markers.map((marker) => (
                  <span
                    key={marker.number}
                    className="case-marker"
                    style={{
                      top: marker.top,
                      left: marker.left,
                    }}
                  >
                    {marker.number.replace(/^0/, "")}
                  </span>
                ))}
              </div>

            </div>
          </figure>

          <div className="case-slider-controls">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous example"
            >
              ←
            </button>

            <span>
              {String(activeIndex + 1).padStart(2, "0")}
              {" / "}
              {String(slides.length).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next example"
            >
              →
            </button>
          </div>

        </div>


        {/* COPY SIDE */}
        <div className="case-customer-copy">
          <div className="kicker">
            Customer-specific commerce
          </div>

          <h3>
            Designing around the customer relationship,
            not just the catalog.
          </h3>

          <p>
            What appeared to be a standard storefront was actually the
            result of customer, pricing, assortment, and product rules
            resolving across multiple systems.
          </p>
        </div>

      </div>


      {/* META / ANNOTATIONS */}
      <div
        key={activeIndex}
        className={`case-annotation-grid case-annotation-slide ${direction}`}
        style={{
          gridTemplateColumns:
            `repeat(${activeSlide.markers.length}, 1fr)`,
        }}
      >
        {activeSlide.markers.map((marker) => (
          <article key={marker.number}>
            <span>{marker.number}</span>

            <strong>
              {marker.title}
            </strong>

            <p>
              {marker.description}
            </p>
          </article>
        ))}
      </div>

    </div>
  );
}