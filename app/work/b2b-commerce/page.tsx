import Image from "next/image";
import Link from "next/link";
import CaseStudyNav from "@/components/CaseStudyNav";
import CaseStudyGallery from "@/components/CaseStudyGallery";
import CustomerCommerceSlider from "@/components/CustomerCommerceSlider";

const caseSections = [
  {
    id: "situation",
    number: "01",
    label: "Situation",
  },
  {
    id: "customer-logic",
    number: "02",
    label: "Customer logic",
  },
  {
    id: "product-decisions",
    number: "03",
    label: "Product decisions",
  },
  {
    id: "role",
    number: "04",
    label: "My role",
  },
  {
    id: "case-work",
    number: "05",
    label: "The work",
  },
  {
    id: "outcome",
    number: "06",
    label: "Outcome",
  },
  {
    id: "reflection",
    number: "07",
    label: "Reflection",
  },
];

export const metadata = {
  title: "B2B Commerce Ecosystem | Hanna Schaefer",
  description:
    "A technical product case study connecting ERP data, customer-specific commerce logic, procurement platforms, and the web experience.",
};

const caseLogos = [
  { name: "Sana Commerce", src: "/logos/sana.svg" },
  {
    name: "Microsoft Dynamics 365 Business Central",
    src: "/logos/business-central.svg",
  },
  { name: "HubSpot", src: "/logos/hubspot.svg" },
  { name: "Cloudflare", src: "/logos/cloudflare.svg" },
];

export default function B2BCommerceCaseStudy() {
  return (
    <main className="case-study">
      <CaseStudyNav sections={caseSections} />

      {/* HERO */}
      <section className="case-hero">
        <div className="container">
          <Link href="/#work" className="case-back">
            ← Selected work
          </Link>

          <div className="case-hero-content">
            <div className="kicker">01 / B2B E-COMMERCE</div>

            <h1>
              Rebuilding digital commerce around{" "}
              <strong>complex customer logic.</strong>
            </h1>

            <p className="case-lead">
              A B2B commerce ecosystem connecting ERP data,
              customer-specific pricing, procurement platforms, content,
              and the web experience.
            </p>

            <div className="case-meta-row">
              <div className="case-logo-panel" aria-label="Core platforms">
                {caseLogos.map((logo) => (
                  <Image
                    key={logo.name}
                    src={logo.src}
                    alt={logo.name}
                    width={32}
                    height={32}
                  />
                ))}
              </div>

              <div className="case-meta-item">
                <span>Role</span>
                <strong>Product Lead</strong>
              </div>

              <div className="case-meta-item">
                <span>Focus</span>
                <strong>Strategy, systems, UX & delivery</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LARGE ARCHITECTURE VISUAL */}
      <section className="architecture-hero-wrap">
        <div className="architecture-hero">
          <div className="architecture-map">
            <div className="architecture-card architecture-bc">
              <span>ERP / Source Data</span>
              <strong>Business Central</strong>
              <p>Products · customers · assortments</p>
            </div>

            <div className="architecture-card architecture-procurement">
              <span>Procurement</span>
              <strong>Ariba + Coupa</strong>
              <p>Enterprise punchout</p>
            </div>

            <div className="architecture-card architecture-sana">
              <span>Commerce Platform</span>
              <strong>Sana Commerce</strong>
              <p>Storefront · content · customer experience</p>
            </div>

            <div className="architecture-card architecture-hubspot">
              <span>Marketing</span>
              <strong>HubSpot</strong>
              <p>Content · forms · conversion</p>
            </div>

            <div className="architecture-card architecture-cloudflare">
              <span>Infrastructure</span>
              <strong>Cloudflare</strong>
              <p>Domains · routing · delivery</p>
            </div>
          </div>

          <p className="architecture-caption">
            Simplified view of the systems shaping the customer experience.
          </p>
        </div>
      </section>

      {/* SITUATION */}
      <section className="case-content-section" id="situation">
        <div className="container case-content-grid">
          <div className="kicker">01 / The situation</div>

          <div className="case-copy">
            <h2>
              The storefront was only one layer of a much larger system.
            </h2>

            <p className="case-intro">
              What a customer could see, purchase, and pay depended on a
              network of customer accounts, company groups, product
              assortments, ERP data, storefront data, and procurement
              relationships.
            </p>

            <p>
              A request that looked simple from the website could have
              dependencies several systems upstream. Customer identity could
              influence branding and pricing. Business Central controlled core
              customer and product rules, while Sana translated those rules
              into the storefront and maintained web-specific merchandising
              data.
            </p>

            <p>
              Enterprise buyers could also enter through procurement platforms
              such as Ariba and Coupa rather than through the traditional
              storefront.
            </p>

            <p>
              The challenge was not simply improving an ecommerce site. It was
              understanding where data lived, how each system affected the next,
              and how to improve the customer experience without breaking the
              commercial logic underneath it.
            </p>
            <a href="#case-work" className="case-work-jump">
              <span>↓</span> View Work
            </a>
            <CaseStudyGallery />
          </div>
        </div>
      </section>

      {/* CUSTOMER LOGIC */}
      <section className="case-content-section case-soft" id="customer-logic">
        <div className="container case-content-grid">
          <div className="kicker">02 / Customer logic</div>

          <div className="case-copy">
            <h2>
              One login could trigger an entire chain of business rules.
            </h2>

            <p className="case-intro">
              I treated personalization as a dependency chain rather than a
              visual feature.
            </p>

            <div className="customer-flow">
              <div>
                <span>01</span>
                <strong>User login</strong>
              </div>

              <span className="flow-arrow">→</span>

              <div>
                <span>02</span>
                <strong>Company group</strong>
              </div>

              <span className="flow-arrow">→</span>

              <div>
                <span>03</span>
                <strong>Assortment</strong>
              </div>

              <span className="flow-arrow">→</span>

              <div>
                <span>04</span>
                <strong>Visibility</strong>
              </div>

              <span className="flow-arrow">→</span>

              <div>
                <span>05</span>
                <strong>Price + experience</strong>
              </div>
            </div>

            <p>
              A signed-in user could be associated with a particular company
              group, which influenced the branded storefront and pricing they
              received. Business Central separately controlled customer
              assortment and whether individual items were eligible for the
              webstore.
            </p>

            <p>
              Understanding that chain changed how I wrote requirements.
              Before asking development to change the interface, I could first
              determine whether the actual issue belonged to UX, storefront
              configuration, synchronization, master data, or ERP logic.
            </p>
          </div>
        </div>
      </section>

      {/* DECISIONS */}
      <section className="case-content-section" id="product-decisions">
        <div className="container case-content-grid">
          <div className="kicker">03 / Product decisions</div>

          <div className="case-copy">
            <h2>
              The hardest decisions were about ownership and dependencies.
            </h2>

            <p className="case-intro">
              Three questions shaped much of the work.
            </p>

            <div className="decision-list">
              <article>
                <span>01</span>

                <div>
                  <h3>Where should each type of data live?</h3>
                  <p>
                    Business Central needed to remain authoritative for core
                    commercial data while Sana handled web-specific
                    presentation and merchandising.
                  </p>
                </div>
              </article>

              <article>
                <span>02</span>

                <div>
                  <h3>How should customer-specific commerce behave?</h3>
                  <p>
                    Pricing, product access, company relationships, and
                    storefront presentation had to resolve into one coherent
                    experience.
                  </p>
                </div>
              </article>

              <article>
                <span>03</span>

                <div>
                  <h3>
                    How do we improve UX without breaking business rules?
                  </h3>
                  <p>
                    Changes had to account for synchronization, cached data,
                    customer assignments, assortment logic, and alternate
                    procurement paths.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* MY ROLE */}
      <section className="case-content-section case-soft" id="role">
        <div className="container case-content-grid">
          <div className="kicker">04 / My role</div>

          <div className="case-copy">
            <h2>
              I worked between the business, the experience, and the technical
              system underneath both.
            </h2>

            <div className="role-list">
              <article>
                <span>Product</span>
                <h3>Turn business needs into decisions.</h3>
                <p>
                  Defined requirements, evaluated tradeoffs, prioritized work,
                  and translated broad requests into executable product
                  decisions.
                </p>
              </article>

              <article>
                <span>Systems</span>
                <h3>Understand the dependency chain.</h3>
                <p>
                  Mapped relationships between Business Central, Sana,
                  procurement platforms, customer records, and synchronization.
                </p>
              </article>

              <article>
                <span>Delivery</span>
                <h3>Coordinate execution across teams.</h3>
                <p>
                  Led work across development, product staff, operations,
                  internal stakeholders, and external platform partners.
                </p>
              </article>

              <article>
                <span>Experience</span>
                <h3>Keep the customer visible inside the system.</h3>
                <p>
                  Improved navigation, content, product discovery, and customer
                  journeys while respecting the underlying commerce rules.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="case-content-section" id="case-work">
        <div className="container case-content-grid">
          <div className="kicker">05 / The work</div>

          <div className="case-copy">
            <h2>
              The work moved constantly between interface and infrastructure.
            </h2>
          </div>
        </div>

        
        <div className="case-visual-story case-visual-story-wide">
          {/* WORK SUBSECTION - CUSTOMER SPECIFIC COMMERCE */}
          <CustomerCommerceSlider />

          {/* WORK SUBSECTION - MASTER DATA */}
          <article className="case-work-diagram-section">
            <div className="case-diagram-visual case-data-diagram">
              <div className="data-system data-system-bc">
                <div className="data-system-label">ERP / SOURCE OF TRUTH</div>
                <h4>Business Central</h4>

                <div className="data-items">
                  <span>Customer records</span>
                  <span>Item data</span>
                  <span>Pricing</span>
                  <span>Customer assortments</span>
                  <span>Webstore visibility</span>
                </div>
              </div>

              <div className="data-sync">
                <span className="data-sync-arrow">→</span>
                <strong>Sync</strong>
                <span>ERP data cached into Sana</span>
                <span className="data-sync-arrow data-sync-arrow-back">←</span>
              </div>

              <div className="data-system data-system-sana">
                <div className="data-system-label">COMMERCE / EXPERIENCE</div>
                <h4>Sana Commerce</h4>

                <div className="data-items">
                  <span>Web titles</span>
                  <span>Descriptions</span>
                  <span>Product imagery</span>
                  <span>Categories + facets</span>
                  <span>Storefront presentation</span>
                </div>
              </div>

              <div className="data-diagram-note">
                <span>Important dependency</span>
                <p>
                  Product synchronization could overwrite Sana-managed merchandising
                  data, so defining system ownership was part of the product decision.
                </p>
              </div>
            </div>

            <div className="case-diagram-copy">
              <div className="kicker">Master data</div>

              <h3>
                Defining the boundary between ERP data and web merchandising.
              </h3>

              <p>
                Business Central and Sana both held information that ultimately shaped
                the storefront, but they served different purposes.
              </p>

              <p>
                Core commercial rules belonged upstream, while Sana gave the team more
                control over web-specific content and presentation. The challenge was
                knowing which system should own each field — and what a synchronization
                could change downstream.
              </p>
            </div>
          </article>

          {/* WORK SUBSECTION - ENTERPRISE PROCUREMENT */}
          <article className="case-work-diagram-section case-work-diagram-reverse">
            <div className="case-diagram-copy">
              <div className="kicker">Enterprise procurement</div>

              <h3>
                Supporting customers whose buying journey started somewhere else.
              </h3>

              <p>
                Not every customer entered through the public storefront. Enterprise
                buyers could begin inside procurement platforms such as Ariba or Coupa
                and access the catalog through a punchout connection.
              </p>

              <p>
                That meant the commerce experience had to work as part of a larger
                purchasing workflow — not simply as a standalone ecommerce website.
              </p>
            </div>

            <div className="case-diagram-visual procurement-diagram">
              <div className="procurement-eyebrow">
                Simplified enterprise buying path
              </div>

              <div className="procurement-flow">
                <div className="procurement-node">
                  <span>01</span>
                  <strong>Ariba / Coupa</strong>
                  <p>Buyer begins inside 3rd party procurement</p>
                </div>

                <div className="procurement-line">
                  <span>→</span>
                  <small>Punchout</small>
                </div>

                <div className="procurement-node procurement-node-primary">
                  <span>02</span>
                  <strong>Sana Commerce</strong>
                  <p>Customer-specific catalog experience</p>
                </div>

                <div className="procurement-line">
                  <span>→</span>
                  <small>Selection</small>
                </div>

                <div className="procurement-node">
                  <span>03</span>
                  <strong>Purchasing workflow</strong>
                  <p>Cart returns to enterprise process</p>
                </div>
              </div>

              <div className="procurement-backend">
                <span>Commerce dependencies</span>

                <div className="procurement-backend-line" />

                <div>
                  <strong>Business Central</strong>
                  <small>
                    Products · customers · pricing · operational data
                  </small>
                </div>
              </div>

              <p className="procurement-note">
                Simplified flow. Exact approval and order routing can vary by customer
                procurement configuration.
              </p>
            </div>
          </article>

        </div>
      </section>

      {/* OUTCOMES */}
      <section className="case-content-section case-soft" id="outcome">
        <div className="container case-content-grid">
          <div className="kicker">06 / Outcome</div>

          <div className="case-copy">
            <h2>
              A commerce model built to support more than a standard online
              store.
            </h2>

            <div className="outcome-list">
              <article>
                <strong>Connected commerce</strong>
                <p>
                  ERP and storefront rules jointly determined customer access,
                  products, and pricing.
                </p>
              </article>

              <article>
                <strong>Multiple buying paths</strong>
                <p>
                  Direct ecommerce operated alongside enterprise procurement
                  through punchout integrations.
                </p>
              </article>

              <article>
                <strong>Customer-specific experiences</strong>
                <p>
                  Company relationships could influence branding, assortment,
                  pricing, and purchasing behavior.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* REFLECTION */}
      <section className="case-content-section" id="reflection">
        <div className="container case-content-grid">
          <div className="kicker">07 / Reflection</div>

          <div className="case-copy reflection-copy">
            <span>What this changed about how I manage products</span>

            <h2>
              A UX problem is often a systems problem wearing a nicer shirt.
            </h2>

            <p>
              This work changed the way I approach product decisions. A request
              that appears to be a simple interface change may actually depend
              on data ownership, synchronization, customer relationships,
              integrations, or an upstream business rule.
            </p>

            <p>
              I learned to map those dependencies before choosing the solution.
              That helps me ask better questions, give technical teams clearer
              requirements, identify risk earlier, and still keep the customer
              experience at the center of the decision.
            </p>
          </div>
        </div>
      </section>

      <section className="case-next">
        <div className="container">
          <div className="kicker">Next case study</div>

          <Link href="/work/platform-migration">
            <span>02 / Platform Migration</span>
            <strong>Managing change across connected systems →</strong>
          </Link>
        </div>
      </section>
    </main>
  );
}