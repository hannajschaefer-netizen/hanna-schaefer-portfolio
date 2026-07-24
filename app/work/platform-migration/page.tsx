import Image from "next/image";
import Link from "next/link";
import CaseStudyNav from "@/components/CaseStudyNav";

export const metadata = {
  title: "Platform Migration | Hanna Schaefer",
  description:
    "A technical product case study about migrating a live B2B commerce ecosystem across domains, infrastructure, search, and connected systems.",
};

const caseSections = [
  {
    id: "situation",
    number: "01",
    label: "Situation",
  },
  {
    id: "risk-map",
    number: "02",
    label: "Risk map",
  },
  {
    id: "migration-strategy",
    number: "03",
    label: "Strategy",
  },
  {
    id: "troubleshooting",
    number: "04",
    label: "Troubleshooting",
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

const migrationLogos = [
  {
    name: "Sana Commerce",
    src: "/logos/sana.svg",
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

export default function PlatformMigrationCaseStudy() {
  return (
    <main className="case-study">
      <CaseStudyNav sections={caseSections} />
      <section className="case-hero">
        <div className="container">
          <Link href="/#work" className="case-back">
            ← Selected work
          </Link>

          <div className="case-hero-content">
            <div className="kicker">
              02 / PLATFORM MIGRATION
            </div>

            <h1>
              Moving a live commerce ecosystem without{" "}
              <strong>losing what made it work.</strong>
            </h1>

            <p className="case-lead">
              A domain and platform transition spanning storefront
              infrastructure, redirects, search indexing, analytics,
              customer access, and connected buying experiences.
            </p>

            <div className="case-meta-row">
              <div
                className="case-logo-panel"
                aria-label="Core platforms"
              >
                {migrationLogos.map((logo) => (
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
                <strong>Product / Project Lead</strong>
              </div>

              <div className="case-meta-item">
                <span>Focus</span>
                <strong>Migration strategy · risk · technical delivery</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="migration-hero-wrap">
        <div className="migration-hero">

          <div className="migration-stage">

            {/* OLD EXPERIENCE */}
            <div className="migration-side migration-side-old">
              <div className="migration-side-label">
                Previous environment
              </div>

              <h2>calloneonline.com</h2>

              <div className="migration-dependency-list">
                <span>Indexed URLs</span>
                <span>Customer accounts</span>
                <span>Commerce paths</span>
                <span>Microsites</span>
                <span>Procurement access</span>
              </div>
            </div>


            {/* CENTER */}
            <div className="migration-center">

              <div className="migration-center-line" />

              <div className="migration-center-node">
                <span>Migration</span>

                <strong>
                  Preserve continuity
                </strong>
              </div>

              <div className="migration-center-arrow">
                →
              </div>

            </div>


            {/* NEW EXPERIENCE */}
            <div className="migration-side migration-side-new">
              <div className="migration-side-label">
                New environment
              </div>

              <h2>calloneinc.com</h2>

              <div className="migration-dependency-list">
                <span>Redirects</span>
                <span>Search indexing</span>
                <span>Analytics</span>
                <span>Product visibility</span>
                <span>Customer continuity</span>
              </div>
            </div>

          </div>


          {/* SYSTEMS BELOW */}
          <div className="migration-systems">

            <div className="migration-systems-label">
              Connected systems
            </div>

            <div className="migration-system-list">
              <span>Sana Commerce</span>
              <span>Cloudflare</span>
              <span>HubSpot</span>
              <span>Business Central</span>
              <span>Ariba + Coupa</span>
            </div>

          </div>


          <p className="migration-caption">
            The visible domain change was only one part of the migration.
            Customer, search, commerce, and infrastructure dependencies
            also had to move safely with it.
          </p>

        </div>
      </section>

      {/* 01 SITUATION */}
      <section
        className="case-content-section"
        id="situation"
      >
        <div className="container">
          <div className="case-content-grid">

            <div className="kicker">
              01 / Situation
            </div>

            <div className="case-copy">

              <h2>
                Changing the domain was the easy part.
                Preserving everything connected to it was harder.
              </h2>

              <p className="case-intro">
                The transition from calloneonline.com to calloneinc.com
                affected far more than the public-facing website.
              </p>

              <p>
                The commerce environment supported customer accounts,
                customer-specific product experiences, branded microsites,
                procurement workflows, marketing infrastructure, analytics,
                redirects, and thousands of existing URLs.
              </p>

              <p>
                That meant the migration had to be approached as a
                dependency problem. A successful launch was not simply
                whether the new site loaded. Customer access, search
                visibility, integrations, and downstream systems all needed
                to continue behaving correctly after the move.
              </p>

            </div>
          </div>
        </div>
      </section>

      <section
        className="case-content-section case-soft"
        id="risk-map"
      >
        <div className="container">

          <div className="case-content-grid">
            <div className="kicker">
              02 / Risk map
            </div>

            <div className="case-copy">
              <h2>
                The biggest risks lived outside the visible page.
              </h2>

              <p className="case-intro">
                A migration could look successful in the browser while
                quietly breaking search visibility, customer access,
                commerce behavior, or connected services.
              </p>

              <p>
                Before treating the domain transition as a launch task,
                I mapped the systems and behaviors that depended on the
                existing environment. That gave the team a clearer picture
                of what actually needed to survive the move.
              </p>
            </div>
          </div>


          {/* RISK MAP */}
          <div
            className="migration-risk-map"
            aria-label="Migration dependency and risk map"
          >

            <div className="migration-risk-lines" aria-hidden="true" />


            {/* SEARCH */}
            <article className="migration-risk-node risk-search">
              <span className="migration-risk-number">
                01
              </span>

              <div>
                <strong>Search continuity</strong>

                <p>
                  Redirects, sitemap output, indexed URLs,
                  canonical domains and crawl behavior.
                </p>
              </div>
            </article>


            {/* CUSTOMER */}
            <article className="migration-risk-node risk-customer">
              <span className="migration-risk-number">
                02
              </span>

              <div>
                <strong>Customer continuity</strong>

                <p>
                  Login, customer accounts, company relationships
                  and customer-specific storefront behavior.
                </p>
              </div>
            </article>


            {/* CENTER */}
            <div className="migration-risk-center">
              <span>
                DOMAIN MIGRATION
              </span>

              <strong>
                calloneonline.com
              </strong>

              <div className="migration-risk-arrow">
                ↓
              </div>

              <strong>
                calloneinc.com
              </strong>
            </div>


            {/* COMMERCE */}
            <article className="migration-risk-node risk-commerce">
              <span className="migration-risk-number">
                03
              </span>

              <div>
                <strong>Commerce continuity</strong>

                <p>
                  Product visibility, assortments, pricing,
                  procurement paths and storefront access.
                </p>
              </div>
            </article>


            {/* 02 RISK MAP INFRASTRUCTURE */}
            <article className="migration-risk-node risk-infrastructure">
              <span className="migration-risk-number">
                04
              </span>

              <div>
                <strong>Infrastructure + measurement</strong>

                <p>
                  Routing, domains, Cloudflare, analytics,
                  HubSpot and connected web services.
                </p>
              </div>
            </article>

          </div>


          <div className="migration-risk-footer">

            <span>
              Product principle
            </span>

            <p>
              The migration was only successful if the customer,
              commercial, search and infrastructure layers continued
              working together after the domain changed.
            </p>

          </div>

        </div>
      </section>

      <section
        className="case-content-section"
        id="migration-strategy"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              03 / Migration strategy
            </div>

            <div className="case-copy">

              <h2>
                I treated launch as the midpoint,
                not the finish line.
              </h2>

              <p className="case-intro">
                The migration needed a plan for both moving the experience
                and validating what happened after the switch.
              </p>

              <p>
                Some dependencies could be tested before launch. Others —
                including search behavior, indexing, redirects, and
                production integrations — only became fully observable once
                the new domain was live.
              </p>

              <p>
                I structured the work around reducing uncertainty in stages:
                understand the dependency chain, prepare the environment,
                execute the transition, validate critical paths, and continue
                investigating anything that behaved differently in production.
              </p>

            </div>
          </div>


          {/* 03 MIGRATION STRATEGY TIMELINE */}
          <div className="migration-strategy">

            <div className="migration-strategy-line" aria-hidden="true" />

            <article className="migration-phase">
              <div className="migration-phase-marker">
                <span>01</span>
              </div>

              <div className="migration-phase-copy">
                <div className="migration-phase-label">
                  Discover
                </div>

                <h3>Map dependencies</h3>

                <p>
                  Identify the domains, storefront behavior, customer paths,
                  integrations, indexed URLs, and connected services affected
                  by the move.
                </p>
              </div>
            </article>


            <article className="migration-phase">
              <div className="migration-phase-marker">
                <span>02</span>
              </div>

              <div className="migration-phase-copy">
                <div className="migration-phase-label">
                  Prepare
                </div>

                <h3>Build the transition path</h3>

                <p>
                  Prepare domain configuration, redirects, platform settings,
                  tracking, and the technical conditions needed for the new
                  environment.
                </p>
              </div>
            </article>


            <article className="migration-phase migration-phase-launch">
              <div className="migration-phase-marker">
                <span>03</span>
              </div>

              <div className="migration-phase-copy">
                <div className="migration-phase-label">
                  Launch
                </div>

                <h3>Move the experience</h3>

                <p>
                  Transition the live environment while watching the customer
                  experience and the systems that depended on the previous
                  domain.
                </p>
              </div>

              <div className="migration-launch-tag">
                Midpoint
              </div>
            </article>


            <article className="migration-phase">
              <div className="migration-phase-marker">
                <span>04</span>
              </div>

              <div className="migration-phase-copy">
                <div className="migration-phase-label">
                  Validate
                </div>

                <h3>Test critical paths</h3>

                <p>
                  Confirm redirects, customer access, product behavior,
                  analytics, search signals, and other high-risk dependencies
                  in the live environment.
                </p>
              </div>
            </article>


            <article className="migration-phase">
              <div className="migration-phase-marker">
                <span>05</span>
              </div>

              <div className="migration-phase-copy">
                <div className="migration-phase-label">
                  Stabilize
                </div>

                <h3>Investigate what changed</h3>

                <p>
                  Monitor production behavior, isolate unexpected symptoms,
                  and distinguish configuration issues from normal migration
                  lag or platform behavior.
                </p>
              </div>
            </article>

          </div>


          <div className="migration-strategy-principle">
            <span>Delivery principle</span>

            <strong>
              Reduce uncertainty before launch.
              Increase observability after it.
            </strong>
          </div>

        </div>
      </section>

      {/* 04 TROUBLESHOOTING */}
      <section
        className="case-content-section case-soft"
        id="troubleshooting"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              04 / Troubleshooting
            </div>

            <div className="case-copy">

              <h2>
                Post-launch symptoms didn’t point to one obvious cause.
              </h2>

              <p className="case-intro">
                Search visibility became one of the clearest examples of why
                migration validation had to continue after the site was live.
              </p>

              <p>
                Google Search Console initially reported problems fetching the
                sitemap. Later, the sitemap was accepted — but reported zero
                discovered pages while thousands of URLs remained outside the
                index.
              </p>

              <p>
                Instead of treating each signal as an isolated SEO issue, I
                worked backward through the migration: sitemap generation,
                configured domains, redirects, crawl accessibility, and the
                platform behavior producing those signals.
              </p>

            </div>
          </div>


          {/* DIAGNOSTIC FLOW */}
          <div className="migration-diagnostic">

            <div className="migration-diagnostic-header">
              <span>Post-launch investigation</span>
              <strong>Search visibility</strong>
            </div>


            {/* SYMPTOM */}
            <div className="diagnostic-symptom">

              <span className="diagnostic-label">
                Symptom
              </span>

              <div className="diagnostic-symptom-main">
                <strong>
                  Sitemap accepted.
                </strong>

                <strong>
                  0 discovered pages.
                </strong>

                <p>
                  Thousands of existing URLs were still not indexed.
                </p>
              </div>

            </div>


            <div className="diagnostic-connector">
              <span>↓</span>
              <small>
                What could produce this signal?
              </small>
            </div>


            {/* HYPOTHESES */}
            <div className="diagnostic-hypotheses">

              <article>
                <span>01</span>

                <strong>
                  Sitemap output
                </strong>

                <p>
                  Was the sitemap exposing the URLs and domain we expected?
                </p>
              </article>


              <article>
                <span>02</span>

                <strong>
                  Domain configuration
                </strong>

                <p>
                  Was the commerce platform still referencing its previous
                  or default domain?
                </p>
              </article>


              <article>
                <span>03</span>

                <strong>
                  Redirect behavior
                </strong>

                <p>
                  Were old URLs resolving cleanly into their intended
                  destinations?
                </p>
              </article>


              <article>
                <span>04</span>

                <strong>
                  Crawl access
                </strong>

                <p>
                  Could authentication or storefront behavior affect what
                  search engines were able to reach?
                </p>
              </article>

            </div>


            <div className="diagnostic-connector">
              <span>↓</span>
              <small>
                Trace the platform behavior
              </small>
            </div>


            {/* FINDING */}
            <div className="diagnostic-finding">

              <div className="diagnostic-finding-label">
                <span>Finding</span>
              </div>

              <div className="diagnostic-finding-copy">
                <h3>
                  The configured platform domain still mattered after the
                  visible site had moved.
                </h3>

                <p>
                  Sitemap output revealed that Sana's domain configuration
                  could continue influencing the URLs exposed to search
                  engines. That made platform configuration part of the
                  indexing investigation — not simply an infrastructure
                  detail.
                </p>

                <p className="diagnostic-caveat">
                  This did not imply that one configuration issue explained
                  every indexing delay. It narrowed the investigation and
                  exposed another dependency that needed to be validated.
                </p>
              </div>

            </div>

          </div>


          {/* REASONING TRAIL */}
          <div className="diagnostic-trail">

            <div className="diagnostic-trail-title">
              Reasoning trail
            </div>

            <div className="diagnostic-trail-steps">

              <article>
                <span>Observe</span>
                <p>
                  Search Console showed conflicting signals after launch.
                </p>
              </article>

              <article>
                <span>Question</span>
                <p>
                  Determine whether the issue lived in Google, routing,
                  access, or platform configuration.
                </p>
              </article>

              <article>
                <span>Trace</span>
                <p>
                  Follow sitemap and URL generation back into the commerce
                  platform.
                </p>
              </article>

              <article>
                <span>Narrow</span>
                <p>
                  Separate confirmed configuration dependencies from
                  symptoms that still required observation.
                </p>
              </article>

            </div>

          </div>

        </div>
      </section>

      {/* 05 THE WORK */}
      <section
        className="case-content-section"
        id="case-work"
      >
        <div className="container">

          <div className="case-content-grid">
            <div className="kicker">
              05 / The work
            </div>

            <div className="case-copy">
              <h2>
                The migration work crossed infrastructure,
                search, and customer experience.
              </h2>

              <p className="case-intro">
                Each layer needed a different kind of validation.
                Routing had to preserve destinations, search needed to
                understand the new environment, and customers still needed
                to reach the correct commerce experience after the move.
              </p>
            </div>
          </div>


          <div className="migration-work">

            {/* DOMAIN + REDIRECTS */}

            <article className="migration-work-section">

              <div className="migration-work-copy">
                <div className="kicker">
                  Domain + redirects
                </div>

                <h3>
                  Preserve the path, not just the homepage.
                </h3>

                <p>
                  The domain transition affected more than a single entry
                  point. Existing URLs, customer links, campaign destinations,
                  and connected experiences all carried assumptions about
                  where the site lived.
                </p>

                <p>
                  Redirect planning focused on preserving meaningful
                  destinations wherever possible rather than sending every
                  legacy URL back to the new homepage.
                </p>
              </div>


              <div className="migration-routing-visual">

                <div className="routing-label">
                  Simplified routing model
                </div>

                <div className="routing-flow">

                  <div className="routing-node">
                    <span>Legacy domain</span>
                    <strong>calloneonline.com</strong>

                    <div className="routing-paths">
                      <small>/products/...</small>
                      <small>/resources/...</small>
                      <small>/customer-path/...</small>
                    </div>
                  </div>


                  <div className="routing-middle">
                    <div className="routing-arrow">
                      →
                    </div>

                    <div className="routing-rule">
                      <span>301</span>
                      <strong>Routing logic</strong>
                      <small>
                        Preserve intended destination
                      </small>
                    </div>
                  </div>


                  <div className="routing-node routing-node-new">
                    <span>Primary domain</span>
                    <strong>calloneinc.com</strong>

                    <div className="routing-paths">
                      <small>/products/...</small>
                      <small>/resources/...</small>
                      <small>/customer-path/...</small>
                    </div>
                  </div>

                </div>


                <div className="routing-footer">
                  <span>Cloudflare</span>

                  <p>
                    Routing and domain behavior became part of the product
                    migration rather than a separate infrastructure task.
                  </p>
                </div>

              </div>

            </article>



            {/* SEARCH + INDEXING*/}

            <article className="migration-work-section migration-work-reverse">

              <div className="migration-search-visual">

                <div className="migration-search-topbar">
                  <span>
                    SEARCH VALIDATION
                  </span>

                  <span>
                    Post-launch
                  </span>
                </div>


                <div className="migration-search-signal">

                  <div>
                    <span>
                      Sitemap
                    </span>

                    <strong>
                      Accepted
                    </strong>
                  </div>

                  <div>
                    <span>
                      Discovered pages
                    </span>

                    <strong className="search-signal-warning">
                      0
                    </strong>
                  </div>

                </div>


                <div className="migration-search-trace">

                  <div>
                    <span>01</span>

                    <strong>
                      Search Console
                    </strong>

                    <small>
                      Observe crawl and sitemap signals
                    </small>
                  </div>

                  <span className="search-trace-arrow">
                    →
                  </span>

                  <div>
                    <span>02</span>

                    <strong>
                      Sitemap output
                    </strong>

                    <small>
                      Inspect generated URLs
                    </small>
                  </div>

                  <span className="search-trace-arrow">
                    →
                  </span>

                  <div>
                    <span>03</span>

                    <strong>
                      Platform config
                    </strong>

                    <small>
                      Trace domain dependency
                    </small>
                  </div>

                </div>


                <div className="migration-search-note">
                  <span>
                    Observed signal
                  </span>

                  <p>
                    A successful sitemap submission did not necessarily mean
                    that Google was discovering the intended URLs.
                  </p>
                </div>

              </div>


              <div className="migration-work-copy">
                <div className="kicker">
                  Search + indexing
                </div>

                <h3>
                  Validate what search engines actually see.
                </h3>

                <p>
                  Search Console became part of the post-launch feedback
                  loop. Sitemap submission, discovery, indexing, redirects,
                  and the platform's configured domain all provided clues
                  about how the migration was being interpreted externally.
                </p>

                <p>
                  Rather than treating indexing as a single pass/fail check,
                  I used those signals to trace dependencies and narrow
                  where configuration needed closer inspection.
                </p>
              </div>

            </article>



            {/* CUSTOMER CONTINUITY */}

            <article className="migration-work-section">

              <div className="migration-work-copy">
                <div className="kicker">
                  Customer continuity
                </div>

                <h3>
                  The new site still had to resolve the right customer experience.
                </h3>

                <p>
                  A successful migration also meant that authenticated
                  customers could still move through the commerce logic
                  that shaped their experience.
                </p>

                <p>
                  Validation extended beyond page availability into the
                  customer path: authentication, company context, product
                  visibility, pricing, and the resulting storefront.
                </p>
              </div>


              <div className="migration-customer-visual">

                <div className="customer-validation-header">
                  <span>
                    Critical customer path
                  </span>

                  <strong>
                    Migration validation
                  </strong>
                </div>


                <div className="customer-validation-flow">

                  <div className="customer-validation-step">
                    <span>01</span>
                    <strong>Login</strong>
                    <small>
                      Customer authenticated
                    </small>
                  </div>

                  <div className="customer-validation-line">
                    →
                  </div>

                  <div className="customer-validation-step">
                    <span>02</span>
                    <strong>Company context</strong>
                    <small>
                      Account relationship resolved
                    </small>
                  </div>

                  <div className="customer-validation-line">
                    →
                  </div>

                  <div className="customer-validation-step">
                    <span>03</span>
                    <strong>Commerce rules</strong>
                    <small>
                      Assortment + pricing applied
                    </small>
                  </div>

                  <div className="customer-validation-line">
                    →
                  </div>

                  <div className="customer-validation-step customer-validation-final">
                    <span>04</span>
                    <strong>Storefront</strong>
                    <small>
                      Correct experience delivered
                    </small>
                  </div>

                </div>


                <div className="customer-validation-status">

                  <div>
                    <span />
                    <p>
                      Authentication
                    </p>
                  </div>

                  <div>
                    <span />
                    <p>
                      Product visibility
                    </p>
                  </div>

                  <div>
                    <span />
                    <p>
                      Pricing behavior
                    </p>
                  </div>

                  <div>
                    <span />
                    <p>
                      Customer navigation
                    </p>
                  </div>

                </div>

              </div>

            </article>

          </div>

        </div>
      </section>

      {/* 06 OUTCOME */}
      <section
        className="case-content-section case-soft"
        id="outcome"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              06 / Outcome
            </div>

            <div className="case-copy">

              <h2>
                The new environment launched — and the migration became easier to observe.
              </h2>

              <p className="case-intro">
                The transition established calloneinc.com as the primary
                experience while giving the team a clearer view into the
                technical dependencies that needed continued validation
                after launch.
              </p>

              <p>
                Some migration work ended at launch. Other work shifted into
                monitoring: search discovery, indexing, redirects, platform
                configuration, and customer-specific paths all remained
                important signals of migration health.
              </p>

            </div>

          </div>


          {/* OUTCOMES */}
          <div className="migration-outcomes">

            <article className="migration-outcome">
              <span>01</span>

              <div>
                <strong>
                  A new primary domain
                </strong>

                <p>
                  The public experience transitioned from
                  calloneonline.com to calloneinc.com, creating the new
                  foundation for the company's digital presence.
                </p>
              </div>
            </article>


            <article className="migration-outcome">
              <span>02</span>

              <div>
                <strong>
                  Broader continuity checks
                </strong>

                <p>
                  Migration validation expanded beyond page availability
                  into customer access, product behavior, routing,
                  integrations, analytics, and search.
                </p>
              </div>
            </article>


            <article className="migration-outcome">
              <span>03</span>

              <div>
                <strong>
                  More observable migration health
                </strong>

                <p>
                  Search Console, sitemap behavior, redirect validation,
                  and platform configuration became part of the
                  post-launch feedback loop.
                </p>
              </div>
            </article>


            <article className="migration-outcome">
              <span>04</span>

              <div>
                <strong>
                  Hidden dependencies surfaced
                </strong>

                <p>
                  The migration exposed how platform-level settings could
                  continue influencing downstream behavior even after the
                  visible customer experience had moved.
                </p>
              </div>
            </article>

          </div>


          {/* HONEST STATUS NOTE */}
          <div className="migration-outcome-note">

            <div className="migration-outcome-note-label">
              <span />
              Post-launch reality
            </div>

            <p>
              Search indexing did not resolve into a single instant
              success state. Thousands of URLs still required monitoring
              and investigation after the transition, reinforcing that
              migration stabilization was part of the project rather than
              an exception to it.
            </p>

          </div>

        </div>
      </section>

      {/* 07 OUTCOME */}
      <section
        className="case-content-section"
        id="reflection"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              07 / Reflection
            </div>

            <div className="case-copy case-reflection-copy">

              <h2>
                A migration is successful when the
                invisible things survive it too.
              </h2>

              <p className="case-intro">
                Moving a website reinforced something I had already learned
                from managing complex commerce products: the interface is
                only the visible edge of the system.
              </p>

              <p>
                Search engines, customer identities, product rules,
                integrations, analytics, procurement paths, and
                infrastructure all carry assumptions about where the
                product lives and how it behaves.
              </p>

              <p>
                The more of those assumptions I could make visible before
                launch, the easier it became to identify risk, ask better
                questions, and understand unexpected behavior afterward.
              </p>

            </div>

          </div>


          {/* REFLECTION TAKEAWAY */}
          <div className="migration-reflection-takeaway">

            <div className="migration-reflection-label">
              What this changed about how I manage products
            </div>

            <blockquote>
              Map the assumptions before the move.
              <strong>
                Treat observation after launch as part of delivery.
              </strong>
            </blockquote>

          </div>

        </div>
      </section>


      {/* NEXT CASE */}
      <section className="case-next">
        <div className="container">
          <div className="kicker">Next case study</div>

          <Link href="/work/interactive-assessment">
            <span>03 / Interactive Product</span>
            <strong>Transforming an interactive product assessment →</strong>
          </Link>
        </div>
      </section>

    </main>
  );
}