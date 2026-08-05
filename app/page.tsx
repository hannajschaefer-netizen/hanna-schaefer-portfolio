import Image from "next/image";
import Link from "next/link";
import { projects, skillGroups } from "@/data/portfolio";
import HomeSectionNav from "@/components/HomeSectionNav";

const commerceLogos = [
  {
    name: "Sana Commerce",
    src: "/logos/sana.svg",
  },
  {
    name: "Microsoft Dynamics 365 Business Central",
    src: "/logos/business-central.svg",
  },
  {
    name: "HubSpot",
    src: "/logos/hubspot.svg",
  },
  {
    name: "Cloudflare",
    src: "/logos/cloudflare.svg",
  },
];

const projectLogos: Record<
  string,
  { name: string; src: string }[]
> = {
  "02": [
    {
      name: "Sana Commerce",
      src: "/logos/sana.svg",
    },
    {
      name: "Cloudflare",
      src: "/logos/cloudflare.svg",
    },
    {
      name: "HubSpot",
      src: "/logos/hubspot.svg",
    },
  ],

  "03": [
    {
      name: "JavaScript",
      src: "/logos/javascript.svg",
    },
    {
      name: "HTML",
      src: "/logos/html.svg",
    },
  
    {
      name: "HubSpot",
      src: "/logos/hubspot.svg",
    },
  ],

};

const approach = [
  ["01", "See the whole system", "Understand people, platforms, dependencies, business rules, risks, and constraints before defining the solution."],
  ["02", "Find the real decision", "Turn broad requests and competing opinions into a clear problem statement, outcome, scope, and priorities."],
  ["03", "Create alignment", "Give stakeholders visibility while protecting the delivery team from unnecessary ambiguity and churn."],
  ["04", "Deliver and adapt", "Break the work into executable phases, resolve blockers, test assumptions, and adjust as new information appears."]
];

const visualProjectImages = [
  {
    caption: "Digital commerce",
    image: "/images/about/commerce.png",
    alt: "B2B e-commerce experience",
  },
  {
    caption: "Systems + migration",
    image: "/images/about/systems.png",
    alt: "Systems architecture and integration work",
  },
  {
    caption: "Interactive products",
    image: "/images/about/product-duo.png",
    alt: "Interactive digital product",
  },
];

const visualProjects = projects.map((project, index) => ({
  ...project,
  ...visualProjectImages[index],

  logos:
    index === 0
      ? commerceLogos
      : projectLogos[project.number] ?? [],
}));

export default function Home() {
  return (
    <>


      <main id="top">
        <section className="hero">
          <div className="hero-glow-layer" aria-hidden="true">
          <div className="hero-glow hero-glow--green" />
          <div className="hero-glow hero-glow--gold" /></div>
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Technical Product &amp; Project Manager</p>
              <h1>I turn complex systems into <span>clear, usable products.</span></h1>
              <p className="lede">I lead cross-functional digital projects across e-commerce, integrations, infrastructure, and user experience—bringing structure to problems that span teams, platforms, and business rules.</p>
              <div className="hero-actions">
                <Link className="btn btn-primary" href="#work">View my work</Link>
                <Link className="btn btn-secondary" href="/Hanna-Schaefer-Resume.pdf">View resume</Link>
              </div>
              <div className="hero-stats">
                <div><strong>3+ yrs</strong><span>Product leadership</span></div>
                <div><strong>ERP + APIs</strong><span>Systems integration</span></div>
                <div><strong>4 Direct</strong><span>Team members managed</span></div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-card">
                <Image
                  src="/images/hanna-hero-crop.webp"
                  alt="Hanna Schaefer"
                  fill
                  priority
                  quality={100}
                  sizes="(max-width: 900px) 100vw, 600px"
                  className="portrait-image"
                />
              </div>
              <div className="availability"><i /><div><strong>Austin, TX</strong><span>Open to technical PM opportunities</span></div></div>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="container">
            <div className="intro-grid">
              <div className="kicker">01 / Selected Work</div>

              <div>
                <h2>I work where strategy, systems, and execution meet.</h2>

                <p className="large-copy">
                  The hardest product problems rarely belong to one department.
                  They sit between business goals, technical constraints, user needs,
                  data, operations, and the people responsible for bringing everything
                  together.
                </p>

                <p>
                  I bring structure to complicated environments, translate between
                  technical and nontechnical teams, and turn broad goals into decisions
                  people can act on.
                </p>
              </div>
            </div>

 <div className="visual-work-grid">
  {visualProjects.map((project) => (
    <Link
      href={project.href}
      className="visual-work-card"
      key={project.number}
      aria-label={`View ${project.caption} case study`}
    >
      <figure className="visual-work-figure">
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes="(max-width: 800px) 100vw, 33vw"
          className="visual-work-image"
        />

        <div className="visual-work-overlay">
          <div className="visual-work-logos" aria-hidden="true">
            {project.logos.map((logo) => (
              <span className="visual-work-logo" key={logo.name}>
                <Image
                  src={logo.src}
                  alt=""
                  width={34}
                  height={34}
                />
              </span>
            ))}
          </div>

          <div className="visual-work-details">
            <div className="visual-work-detail">
              <span>Role</span>
              <p>{project.role}</p>
            </div>

            <div className="visual-work-detail">
              <span>Systems</span>
              <p>{project.systems.join(" · ")}</p>
            </div>
          </div>
        </div>

        <figcaption>{project.caption}</figcaption>
      </figure>
    </Link>
  ))}
</div>
          

            {/* <div className="about-visual-strip">
              <figure className="about-visual about-visual--wide">
                <Image
                  src="/images/about/commerce.png"
                  alt="B2B e-commerce experience"
                  fill
                  sizes="(max-width: 760px) 100vw, 45vw"
                />
                <figcaption>Digital commerce</figcaption>
              </figure>

              <figure className="about-visual">
                <Image
                  src="/images/about/systems.png"
                  alt="Systems architecture and integration work"
                  fill
                  sizes="(max-width: 760px) 100vw, 27vw"
                />
                <figcaption>Systems + migration</figcaption>
              </figure>

              <figure className="about-visual">
                <Image
                  src="/images/about/product-duo.png"
                  alt="Interactive digital product"
                  fill
                  sizes="(max-width: 760px) 100vw, 27vw"
                />
                <figcaption>Interactive products</figcaption>
              </figure>
            </div>*/}
          </div>
        </section>

        {/* <section className="section soft">
          <div className="container">
            <div className="section-head">
              <div className="kicker">02 / Selected work</div>

              <h2>Complex problems, made simpler.</h2>

              <p>
                A selection of projects where business logic, technical systems,
                and user experience had to be understood together.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${index === 0 ? "feature" : ""}`}
                  key={project.number}
                >
                  {index === 0 && (
                    <div
                      className="project-logo-rail"
                      aria-label="Key platforms"
                    >
                      {commerceLogos.map((logo) => (
                        <div
                          className="project-logo"
                          key={logo.name}
                          title={logo.name}
                        >
                          <Image
                            src={logo.src}
                            alt={logo.name}
                            width={56}
                            height={56}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {index === 0 ? (
                    <div className="project-label">
                      <span>{project.number}</span>
                      <span>{project.category}</span>
                    </div>
                  ) : (
                    <div className="secondary-project-eyebrow">
                      <div className="project-label">
                        <span>{project.number}</span>
                        <span>{project.category}</span>
                      </div>

                      {projectLogos[project.number] && (
                        <div
                          className="project-inline-logos"
                          aria-hidden="true"
                        >
                          {projectLogos[project.number].map((logo) => (
                            <Image
                              key={logo.name}
                              src={logo.src}
                              alt=""
                              width={24}
                              height={24}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <h3>{project.title}</h3>

                  <p>{project.summary}</p>

                  <div className="project-meta">
                    <div>
                      <span>Role</span>
                      <p>{project.role}</p>
                    </div>

                    <div>
                      <span>Systems</span>
                      <p>{project.systems.join(" · ")}</p>
                    </div>
                  </div>

                  <Link href={project.href} className="text-link">
                    View case study ↗
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section> */}

        <section className="section soft" id="approach">
          <div className="container">
            <div className="section-head split"><div><div className="kicker">02 / Approach</div><h2>Big picture first. Then the path forward.</h2></div><p>I map the system, define the real decision, create alignment, and move the work forward in clear, testable phases.</p></div>
            <div className="approach-grid">
              {approach.map(([n, t, b]) => <article className="approach-card" key={n}><span>{n}</span><h3>{t}</h3><p>{b}</p></article>)}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container skills-layout">
            <div className="section-head"><div className="kicker">03 / Technical fluency</div><h2>Comfortable across layers.</h2><p>I work closely enough with platforms, integrations, data, and front-end systems to ask better questions and make informed product decisions.</p></div>
            <div className="skills-grid">
              {skillGroups.map(g => <article key={g.title}><h3>{g.title}</h3><ul>{g.items.map(i => <li key={i}>{i}</li>)}</ul></article>)}
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container contact-card" id="contact">
            <div><div className="kicker">04 / Contact</div><h2>Have a complicated product problem?</h2><p>I&apos;m looking for technical product and project management opportunities where systems thinking and thoughtful execution matter.</p></div>
            <div className="contact-actions"><a className="btn btn-primary" href="mailto:hanna.j.schaefer@gmail.com">Start a conversation</a><a className="contact-email" href="mailto:hanna.j.schaefer@gmail.com">hanna.j.schaefer@gmail.com</a></div>
          </div>
        </section>
      </main >

      
    </>
  );
}
