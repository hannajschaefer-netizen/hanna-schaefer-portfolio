import Image from "next/image";
import Link from "next/link";
import CaseStudyNav from "@/components/CaseStudyNav";

export const metadata = {
  title: "Interactive Product Assessment | Hanna Schaefer",
  description:
    "A product case study about transforming expert knowledge into an interactive assessment with conditional logic, scoring, personalized results, lead capture, and downloadable recommendations.",
};

const caseSections = [
  {
    id: "problem",
    number: "01",
    label: "Problem",
  },
  {
    id: "decision-model",
    number: "02",
    label: "Decision model",
  },
  {
    id: "experience-design",
    number: "03",
    label: "Experience design",
  },
  {
    id: "logic-scoring",
    number: "04",
    label: "Logic + scoring",
  },
  {
    id: "case-work",
    number: "05",
    label: "The build",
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

export default function InteractiveAssessmentCaseStudy() {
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

            <div className="kicker">
              03 / INTERACTIVE PRODUCT
            </div>

            <h1>
              Turning technical expertise into a{" "}
              <strong>guided decision product.</strong>
            </h1>

            <p className="case-lead">
              An interactive AV readiness assessment combining
              structured questions, scoring logic, personalized
              recommendations, lead capture, and a downloadable
              results experience.
            </p>

            <div className="case-meta-row">

              <div className="case-meta-item">
                <span>Role</span>
                <strong>Product Lead + Builder</strong>
              </div>

              <div className="case-meta-item">
                <span>Focus</span>
                <strong>Product strategy, UX & logic</strong>
              </div>

              <div className="case-meta-item">
                <span>Build</span>
                <strong>HTML · CSS · JavaScript · HubSpot</strong>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* HERO */}
      <section className="assessment-hero-wrap">
        <div className="assessment-hero">

          <div className="assessment-hero-label">
            Product decision flow
          </div>

          <div className="assessment-product-flow">

            <div className="assessment-flow-node">
              <span>01</span>
              <strong>Assess</strong>
              <p>
                Structured questions capture the user's current
                environment and readiness.
              </p>
            </div>

            <div className="assessment-flow-arrow">
              →
            </div>

            <div className="assessment-flow-node">
              <span>02</span>
              <strong>Interpret</strong>
              <p>
                Answer values feed a scoring model that evaluates
                strengths and gaps.
              </p>
            </div>

            <div className="assessment-flow-arrow">
              →
            </div>

            <div className="assessment-flow-node assessment-flow-primary">
              <span>03</span>
              <strong>Personalize</strong>
              <p>
                The result changes based on the user's assessment
                rather than returning one generic response.
              </p>
            </div>

            <div className="assessment-flow-arrow">
              →
            </div>

            <div className="assessment-flow-node">
              <span>04</span>
              <strong>Act</strong>
              <p>
                Recommendations, downloadable results, and
                consultation paths turn insight into a next step.
              </p>
            </div>

          </div>


          <div className="assessment-product-output">

            <span>
              Questions
            </span>

            <span>
              Conditional experience
            </span>

            <span>
              Score
            </span>

            <span>
              Results
            </span>

            <span>
              HubSpot
            </span>

            <span>
              PDF
            </span>

          </div>


          <p className="assessment-hero-caption">
            The assessment was designed as a small product system:
            collect meaningful inputs, translate them into a decision,
            and give the user something useful in return.
          </p>

        </div>
      </section>

      {/* 01 PROBLEM */}
      <section
        className="case-content-section"
        id="problem"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              01 / Problem
            </div>

            <div className="case-copy">

              <h2>
                Expertise existed.
                The customer still needed a way to use it.
              </h2>

              <p className="case-intro">
                Evaluating the readiness of a meeting environment
                requires more than asking whether a room has a camera,
                microphone, and conferencing platform.
              </p>

              <p>
                Reliability depends on how those pieces work together:
                platform compatibility, audio quality, microphone
                coverage, camera performance, content sharing,
                software maintenance, and the ability to perform
                consistently when the room is actually needed.
              </p>

              <p>
                The opportunity was to turn that internal expertise
                into something a prospective customer could use
                independently — without requiring them to already
                understand AV infrastructure.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* 02 DECISION MODEL */}
      <section
        className="case-content-section case-soft"
        id="decision-model"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              02 / Decision model
            </div>

            <div className="case-copy">

              <h2>
                Before I could build the assessment,
                I had to define what a good answer meant.
              </h2>

              <p className="case-intro">
                The product needed to translate technical AV considerations
                into a decision model that made sense to someone who was not
                necessarily an AV specialist.
              </p>

              <p>
                I organized the assessment around the conditions that most
                directly affected meeting readiness, then structured the
                questions so each response contributed meaningful information
                rather than simply creating a longer questionnaire.
              </p>

              <p>
                The scoring model became the bridge between expert knowledge
                and the customer-facing experience: individual answers fed
                section-level signals, which then contributed to an overall
                readiness result and recommendation.
              </p>

            </div>

          </div>


          {/* DECISION MODEL */}
          <div className="assessment-decision-model">

            {/* INPUT */}
            <div className="assessment-decision-column">

              <div className="assessment-model-label">
                Input
              </div>

              <div className="assessment-model-block">
                <span>01</span>

                <strong>
                  Customer answers
                </strong>

                <p>
                  Simple responses capture what is happening in the
                  meeting environment today.
                </p>
              </div>

            </div>


            <div
              className="assessment-model-connector"
              aria-hidden="true"
            >
              →
            </div>


            {/* INTERPRET */}
            <div className="assessment-decision-column">

              <div className="assessment-model-label">
                Interpret
              </div>

              <div className="assessment-model-block assessment-model-primary">
                <span>02</span>

                <strong>
                  Readiness signals
                </strong>

                <p>
                  Each answer contributes to a structured view of reliability,
                  compatibility, and user experience.
                </p>
              </div>

            </div>


            <div
              className="assessment-model-connector"
              aria-hidden="true"
            >
              →
            </div>


            {/* SCORE */}
            <div className="assessment-decision-column">

              <div className="assessment-model-label">
                Evaluate
              </div>

              <div className="assessment-model-block">
                <span>03</span>

                <strong>
                  Score + patterns
                </strong>

                <p>
                  The system combines individual signals into section and
                  overall readiness states.
                </p>
              </div>

            </div>


            <div
              className="assessment-model-connector"
              aria-hidden="true"
            >
              →
            </div>


            {/* OUTPUT */}
            <div className="assessment-decision-column">

              <div className="assessment-model-label">
                Output
              </div>

              <div className="assessment-model-block">
                <span>04</span>

                <strong>
                  Recommendation
                </strong>

                <p>
                  Results explain the user's current state and provide a
                  practical next step.
                </p>
              </div>

            </div>

          </div>


          {/* QUESTION DOMAINS */}
          <div className="assessment-domains">

            <div className="assessment-domains-heading">

              <span>
                Assessment domains
              </span>

              <p>
                The questions were grouped around the factors most likely to
                influence whether a meeting space would perform reliably.
              </p>

            </div>


            <div className="assessment-domain-list">

              <article>
                <span>01</span>

                <strong>
                  Platform readiness
                </strong>

                <p>
                  Teams, Zoom, Webex, and the collaboration environment
                  surrounding the room.
                </p>
              </article>


              <article>
                <span>02</span>

                <strong>
                  Audio + microphone
                </strong>

                <p>
                  Whether participants can hear and be heard consistently
                  across the space.
                </p>
              </article>


              <article>
                <span>03</span>

                <strong>
                  Camera + visibility
                </strong>

                <p>
                  Whether remote participants can clearly see the people
                  and activity that matter.
                </p>
              </article>


              <article>
                <span>04</span>

                <strong>
                  Content sharing
                </strong>

                <p>
                  How reliably users can move information from their device
                  into the meeting experience.
                </p>
              </article>


              <article>
                <span>05</span>

                <strong>
                  Maintenance
                </strong>

                <p>
                  Updates, software state, and operational consistency
                  between meetings.
                </p>
              </article>


              <article>
                <span>06</span>

                <strong>
                  Reliability under pressure
                </strong>

                <p>
                  Whether the room continues working when the meeting is
                  important enough that failure is costly.
                </p>
              </article>

            </div>

          </div>


          {/* PRODUCT PRINCIPLE */}
          <div className="assessment-decision-principle">

            <span>
              Product principle
            </span>

            <strong>
              Ask only what changes the decision.
            </strong>

            <p>
              Every question needed a reason to exist:
              either it changed the score, changed the recommendation,
              or helped the user understand an important readiness gap.
            </p>

          </div>

        </div>
      </section>

      {/* 03 EXPERIENCE DESIGN */}
      <section
        className="case-content-section"
        id="experience-design"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              03 / Experience design
            </div>

            <div className="case-copy">

              <h2>
                The experience needed to feel lighter than the decision model underneath it.
              </h2>

              <p className="case-intro">
                The assessment contained multiple categories, scoring rules,
                and recommendation states, but the customer should never feel
                like they were operating a technical diagnostic tool.
              </p>

              <p>
                I designed the experience around progressive disclosure:
                sections begin collapsed, one area opens at a time, and the
                interface guides the user through the assessment without
                exposing the complexity of the scoring model.
              </p>

              <p>
                The visual system stayed deliberately quiet — clear hierarchy,
                restrained color, and lightweight interaction — so the user
                could focus on answering rather than learning the interface.
              </p>

            </div>

          </div>


          {/* EXPERIENCE PRINCIPLES */}
          <div className="assessment-experience-principles">

            <article>
              <span>01</span>
              <strong>Progressive disclosure</strong>
              <p>
                Keep sections collapsed until the user needs them rather than
                presenting the entire assessment at once.
              </p>
            </article>

            <article>
              <span>02</span>
              <strong>One clear action</strong>
              <p>
                Each state should make the next interaction obvious without
                competing controls or unnecessary explanation.
              </p>
            </article>

            <article>
              <span>03</span>
              <strong>Immediate feedback</strong>
              <p>
                Scoring and completion behavior help the user understand that
                their answers are contributing to a meaningful result.
              </p>
            </article>

          </div>


          {/* PRODUCT WALKTHROUGH */}
          <div className="assessment-ui-story">

            <div className="assessment-ui-copy">

              <div className="kicker">
                Guided assessment
              </div>

              <h3>
                Structure the journey before asking the user to think.
              </h3>

              <p>
                The interface separates the assessment into focused sections,
                giving users a clear sense of progress while reducing the
                cognitive load of a longer technical questionnaire.
              </p>

              <div className="assessment-ui-notes">

                <div>
                  <span>01</span>
                  <p>
                    Sections begin collapsed so the page feels approachable.
                  </p>
                </div>

                <div>
                  <span>02</span>
                  <p>
                    The active section becomes the clear focus of the page.
                  </p>
                </div>

                <div>
                  <span>03</span>
                  <p>
                    Completed answers feed the score without exposing the
                    underlying calculation.
                  </p>
                </div>

              </div>

            </div>


            <figure className="assessment-ui-visual">

              <div className="assessment-ui-frame">
                <Image
                  src="/images/case-studies/interactive-assessment/assessment-main.png"
                  alt="Interactive AV readiness assessment interface"
                  fill
                  sizes="(max-width: 850px) 100vw, 58vw"
                />

                <span className="assessment-ui-marker marker-one">
                  1
                </span>

                <span className="assessment-ui-marker marker-two">
                  2
                </span>

                <span className="assessment-ui-marker marker-three">
                  3
                </span>
              </div>

              <figcaption>
                Interactive assessment experience
              </figcaption>

            </figure>

          </div>

        </div>
      </section>

      {/* 04 LOGIC SCORING */}
      <section
        className="case-content-section case-soft"
        id="logic-scoring"
      >
        <div className="container">

          <div className="case-content-grid">

            <div className="kicker">
              04 / Logic + scoring
            </div>

            <div className="case-copy">

              <h2>
                Every interaction had to resolve into something meaningful.
              </h2>

              <p className="case-intro">
                The interface collected simple answers, but those answers
                needed to produce a consistent assessment of the user's
                environment rather than a generic completion screen.
              </p>

              <p>
                I translated responses into structured scoring logic,
                evaluated readiness across the assessment, and used the
                resulting state to determine what the user saw next.
              </p>

              <p>
                That separation was important: the customer experience could
                stay simple while the logic underneath handled evaluation,
                result generation, and downstream actions.
              </p>

            </div>

          </div>


          {/* SCORING ENGINE */}
          <div className="assessment-scoring-engine">

            <div className="assessment-scoring-header">
              <span>
                Simplified decision engine
              </span>

              <strong>
                Input → interpretation → output
              </strong>
            </div>


            <div className="assessment-scoring-flow">

              {/* INPUT */}
              <div className="scoring-stage">

                <div className="scoring-stage-label">
                  Input
                </div>

                <div className="scoring-stage-main">
                  <span>01</span>

                  <strong>
                    Answer values
                  </strong>

                  <p>
                    Each response carries meaning for the readiness
                    condition being evaluated.
                  </p>
                </div>

              </div>


              <div
                className="scoring-flow-arrow"
                aria-hidden="true"
              >
                →
              </div>


              {/* SECTION */}
              <div className="scoring-stage">

                <div className="scoring-stage-label">
                  Evaluate
                </div>

                <div className="scoring-stage-main">
                  <span>02</span>

                  <strong>
                    Section state
                  </strong>

                  <p>
                    Related answers combine into signals about specific
                    areas of the environment.
                  </p>
                </div>

              </div>


              <div
                className="scoring-flow-arrow"
                aria-hidden="true"
              >
                →
              </div>


              {/* SCORE */}
              <div className="scoring-stage">

                <div className="scoring-stage-label">
                  Resolve
                </div>

                <div className="scoring-stage-main scoring-stage-primary">
                  <span>03</span>

                  <strong>
                    Readiness result
                  </strong>

                  <p>
                    The completed assessment resolves into an overall
                    result state.
                  </p>
                </div>

              </div>


              <div
                className="scoring-flow-arrow"
                aria-hidden="true"
              >
                →
              </div>


              {/* OUTPUT */}
              <div className="scoring-stage">

                <div className="scoring-stage-label">
                  Respond
                </div>

                <div className="scoring-stage-main">
                  <span>04</span>

                  <strong>
                    Personalized output
                  </strong>

                  <p>
                    The result determines the feedback and next steps
                    presented to the user.
                  </p>
                </div>

              </div>

            </div>


            {/* SYSTEM OUTPUTS */}
            <div className="assessment-scoring-outputs">

              <span>
                Result screen
              </span>

              <span>
                Recommendations
              </span>

              <span>
                Lead data
              </span>

              <span>
                Downloadable PDF
              </span>

              <span>
                Consultation CTA
              </span>

            </div>

          </div>
          {/* LOGIC DETAIL */}
          <div className="assessment-logic-story">

            <div className="assessment-logic-copy">

              <div className="kicker">
                Logic architecture
              </div>

              <h3>
                Keep the scoring model separate from the interface.
              </h3>

              <p>
                The assessment UI handled interaction, while JavaScript
                maintained answer state, calculated the score, determined
                the result, and prepared the information needed by the
                results and lead-capture experiences.
              </p>

              <p>
                This made it easier to change the presentation without
                rewriting the core decision logic — and easier to reason
                about what should happen when an answer changed.
              </p>

            </div>


            <div className="assessment-logic-visual">

              <div className="logic-code-topbar">
                <span>
                  assessment.js
                </span>

                <span>
                  simplified
                </span>
              </div>


              <div className="logic-code">

                <div>
                  <span className="logic-line-number">
                    01
                  </span>

                  <p>
                    <strong>capture</strong>
                    <span> answer state</span>
                  </p>
                </div>

                <div>
                  <span className="logic-line-number">
                    02
                  </span>

                  <p>
                    <strong>evaluate</strong>
                    <span> section responses</span>
                  </p>
                </div>

                <div>
                  <span className="logic-line-number">
                    03
                  </span>

                  <p>
                    <strong>calculate</strong>
                    <span> readiness score</span>
                  </p>
                </div>

                <div>
                  <span className="logic-line-number">
                    04
                  </span>

                  <p>
                    <strong>resolve</strong>
                    <span> result state</span>
                  </p>
                </div>

                <div>
                  <span className="logic-line-number">
                    05
                  </span>

                  <p>
                    <strong>render</strong>
                    <span> personalized feedback</span>
                  </p>
                </div>

                <div>
                  <span className="logic-line-number">
                    06
                  </span>

                  <p>
                    <strong>prepare</strong>
                    <span> lead + PDF data</span>
                  </p>
                </div>

              </div>


              <div className="logic-code-footer">

                <span>
                  HTML / CSS
                </span>

                <span>
                  JavaScript
                </span>

                <span>
                  HubSpot
                </span>

                <span>
                  PDF generation
                </span>

              </div>

            </div>

          </div>


          {/* PRINCIPLE */}
          <div className="assessment-logic-principle">

            <span>
              Product principle
            </span>

            <p>
              <strong>
                The user should understand the result,
                not the machinery required to calculate it.
              </strong>
            </p>

          </div>

        </div>
      </section>

      {/* 05 CASE WORK */}
      <section
        className="case-content-section"
        id="case-work"
      >
        <div className="container">

          <div className="case-content-grid">
            <div className="kicker">
              05 / The build
            </div>

            <div className="case-copy">

              <h2>
                The assessment was only useful if the entire journey worked together.
              </h2>

              <p className="case-intro">
                I built the experience as a connected flow rather than a
                standalone questionnaire: capture answers, calculate the
                result, collect lead information, generate a useful takeaway,
                and create a clear path into the next conversation.
              </p>

              <p>
                That meant coordinating front-end interaction, scoring logic,
                HubSpot lead capture, personalized results, PDF generation,
                and conversion behavior as parts of the same product.
              </p>

            </div>
          </div>


          {/* PRODUCT PIPELINE */}
          <div className="assessment-build-pipeline">

            <div className="assessment-build-pipeline-label">
              End-to-end product flow
            </div>

            <div className="assessment-build-flow">

              <article>
                <span>01</span>
                <strong>Assessment</strong>
                <p>
                  Capture structured answers through the interactive UI.
                </p>
              </article>

              <div className="assessment-build-arrow">
                →
              </div>

              <article>
                <span>02</span>
                <strong>Scoring</strong>
                <p>
                  Translate responses into readiness and result state.
                </p>
              </article>

              <div className="assessment-build-arrow">
                →
              </div>

              <article>
                <span>03</span>
                <strong>Lead capture</strong>
                <p>
                  Pass customer information and assessment context into HubSpot.
                </p>
              </article>

              <div className="assessment-build-arrow">
                →
              </div>

              <article>
                <span>04</span>
                <strong>Results</strong>
                <p>
                  Present personalized feedback and readiness recommendations.
                </p>
              </article>

              <div className="assessment-build-arrow">
                →
              </div>

              <article>
                <span>05</span>
                <strong>Next step</strong>
                <p>
                  Offer a downloadable PDF and consultation path.
                </p>
              </article>

            </div>

          </div>

          <article className="assessment-build-story">

            <div className="assessment-build-copy">

              <div className="kicker">
                Lead capture
              </div>

              <h3>
                Ask for contact information after the user has already received value.
              </h3>

              <p>
                The assessment experience happens first. Once the user
                completes the diagnostic, the lead-capture step becomes part
                of receiving their personalized result rather than a barrier
                placed before the interaction.
              </p>

              <p>
                HubSpot receives the contact information alongside assessment
                context, giving the sales team more useful information than a
                generic form submission.
              </p>

            </div>


            <div className="assessment-lead-visual">

              <div className="assessment-lead-header">
                <span>Assessment complete</span>
                <strong>Get your results</strong>
              </div>

              <div className="assessment-lead-form">

                <div>
                  <span>First name</span>
                </div>

                <div>
                  <span>Last name</span>
                </div>

                <div className="assessment-lead-wide">
                  <span>Email</span>
                </div>

                <div className="assessment-lead-wide">
                  <span>Mobile</span>
                </div>

                <button type="button">
                  View my results
                </button>

              </div>


              <div className="assessment-lead-data">
                <span>Passed to HubSpot</span>

                <div>
                  <small>Contact information</small>
                  <small>Assessment answers</small>
                  <small>Readiness context</small>
                </div>
              </div>

            </div>

          </article>

          <article className="assessment-build-story assessment-build-story-reverse">

            <div className="assessment-result-visual">

              <div className="assessment-result-top">
                <span>
                  YOUR AV READINESS
                </span>

                <strong>
                  Results
                </strong>
              </div>


              <div className="assessment-result-score">
                <div>
                  <span>Overall readiness</span>

                  <strong>
                    Personalized result
                  </strong>
                </div>

                <div className="assessment-result-ring">
                  <span>✓</span>
                </div>
              </div>


              <div className="assessment-result-sections">

                <div>
                  <span />
                  <strong>Platform readiness</strong>
                  <small>Result based on assessment responses</small>
                </div>

                <div>
                  <span />
                  <strong>Reliability under pressure</strong>
                  <small>Result based on assessment responses</small>
                </div>

              </div>


              <div className="assessment-result-recommendation">
                <span>
                  Recommendation
                </span>

                <p>
                  Surface the areas that deserve attention and give the user
                  a clear next step rather than simply displaying a score.
                </p>
              </div>

            </div>


            <div className="assessment-build-copy">

              <div className="kicker">
                Personalized results
              </div>

              <h3>
                Give the score context instead of making the number the product.
              </h3>

              <p>
                The result experience translates the assessment into feedback
                the user can actually understand. The objective was not simply
                to grade the room, but to explain what the result means and
                where improvement may be needed.
              </p>

              <p>
                That turns the output from a scorecard into a decision-support
                experience.
              </p>

            </div>

          </article>

          <article className="assessment-build-story">

            <div className="assessment-build-copy">

              <div className="kicker">
                Takeaway + conversion
              </div>

              <h3>
                Let the result remain useful after the browser closes.
              </h3>

              <p>
                Users could download their assessment as a PDF, extending the
                value of the interaction beyond the immediate web session.
              </p>

              <p>
                A consultation CTA provided a natural next step for users who
                wanted help interpreting or improving their environment,
                without making the assessment itself feel like a sales gate.
              </p>

            </div>


            <div className="assessment-output-visual">

              <div className="assessment-output-document">

                <div className="assessment-output-logo">
                  AV READINESS
                </div>

                <span className="assessment-output-title">
                  Your assessment results
                </span>

                <div className="assessment-output-lines">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="assessment-output-score-block">
                  <small>Readiness summary</small>
                  <strong>Personalized</strong>
                </div>

                <div className="assessment-output-lines assessment-output-lines-short">
                  <span />
                  <span />
                </div>

              </div>


              <div className="assessment-output-actions">

                <div>
                  <span>01</span>
                  <strong>Download PDF</strong>
                  <p>
                    Keep and share the assessment results.
                  </p>
                </div>

                <div>
                  <span>02</span>
                  <strong>Request a consultation</strong>
                  <p>
                    Continue into a higher-intent sales conversation.
                  </p>
                </div>

              </div>

            </div>

          </article>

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
                One interaction created value on both sides of the conversation.
              </h2>

              <p className="case-intro">
                The finished product gave prospective customers a structured
                way to evaluate their own meeting environment while giving
                the business more context about the problems behind a lead.
              </p>

              <p>
                Instead of asking someone to submit a generic contact form,
                the experience first helped them identify readiness gaps,
                understand their result, and leave with a personalized
                takeaway.
              </p>

              <p>
                When a customer chose to continue the conversation, their
                assessment context could travel with the lead — creating a
                stronger starting point for the next interaction.
              </p>

            </div>

          </div>


          {/* TWO-SIDED VALUE */}
          <div className="assessment-outcome-value">

            <article>

              <div className="assessment-outcome-heading">
                <span>01</span>

                <div>
                  <small>
                    Customer value
                  </small>

                  <h3>
                    A useful answer before a sales conversation.
                  </h3>
                </div>
              </div>


              <div className="assessment-outcome-points">

                <div>
                  <strong>
                    Self-service diagnostic
                  </strong>

                  <p>
                    Users could evaluate their meeting environment without
                    needing AV expertise to begin.
                  </p>
                </div>

                <div>
                  <strong>
                    Personalized feedback
                  </strong>

                  <p>
                    The result reflected their answers rather than returning
                    the same generic content to everyone.
                  </p>
                </div>

                <div>
                  <strong>
                    Portable takeaway
                  </strong>

                  <p>
                    Downloadable results gave the assessment value beyond
                    the immediate browser session.
                  </p>
                </div>

              </div>

            </article>


            <article>

              <div className="assessment-outcome-heading">
                <span>02</span>

                <div>
                  <small>
                    Business value
                  </small>

                  <h3>
                    More context than a traditional lead form could provide.
                  </h3>
                </div>
              </div>


              <div className="assessment-outcome-points">

                <div>
                  <strong>
                    Structured lead context
                  </strong>

                  <p>
                    Assessment answers could accompany the contact record
                    rather than reducing the interaction to name and email.
                  </p>
                </div>

                <div>
                  <strong>
                    Higher-intent next step
                  </strong>

                  <p>
                    The consultation path appeared after the user had already
                    explored a problem relevant to the business.
                  </p>
                </div>

                <div>
                  <strong>
                    Reusable expertise
                  </strong>

                  <p>
                    Internal AV knowledge became a repeatable digital
                    experience that could support customers at scale.
                  </p>
                </div>

              </div>

            </article>

          </div>


          {/* OUTCOME SUMMARY */}
          <div className="assessment-outcome-summary">

            <span>
              Product outcome
            </span>

            <p>
              <strong>
                The assessment turned expertise into a repeatable customer
                experience.
              </strong>

              What had previously required explanation from a knowledgeable
              person could now be introduced through a guided digital product,
              while still creating a natural path back to human expertise
              when the customer needed it.
            </p>

          </div>

        </div>
      </section>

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
                Good product design doesn’t remove complexity.
                It decides who has to carry it.
              </h2>

              <p className="case-intro">
                The assessment worked because the customer never needed to
                understand the scoring model, data structure, integrations,
                or technical rules required to produce their result.
              </p>

              <p>
                That complexity still existed — but it lived inside the
                product rather than inside the user’s experience.
              </p>

              <p>
                Building the assessment reinforced how I approach technical
                products more broadly: understand the system deeply enough
                that the interface can remain simple, make every interaction
                serve a decision, and connect the experience to a useful
                outcome rather than treating engagement itself as success.
              </p>

            </div>

          </div>


          {/* REFLECTION TAKEAWAY */}
          <div className="assessment-reflection-takeaway">

            <div className="assessment-reflection-label">
              What this changed about how I build products
            </div>

            <blockquote>
              Understand the complexity underneath.
              <strong>
                Then design so the user doesn’t have to.
              </strong>
            </blockquote>

          </div>

        </div>
      </section>

      <section className="case-next">
        <div className="container">
          <div className="kicker">Selected work</div>

          <Link href="/#work">
            <span>Back to portfolio</span>
            <strong>
              Explore all selected work →
            </strong>
          </Link>
        </div>
      </section>

    </main>
  );
}