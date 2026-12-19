/**
 * /essays/canonical/intelligence-in-service-of-lawful-continuity
 * C023 — Intelligence in Service of Lawful Continuity
 * The Integration of Intelligence Functionality into LRT/KPCS Intersection Governance
 *
 * Classification: Constitutional Architecture · Rev. 005c · Candidate publication
 * Publisher: Standing State Press
 * Companion Plate: P060 — Intelligence in Service of Lawful Continuity (candidate d)
 * Registration: SSP-C023-VR-011 (/system/registrations/ssp-c023-vr-011)
 *
 * Corpus lineage (C-series): C021 → C022 → C023
 *
 * Publication standing (author ruling, 19 December 2026): published as a
 * candidate constitutional synthesis. Freeze: HOLD. Execution authority:
 * NOT CONFERRED. T1 and T2 adopted and disclosed in the Editorial Notice.
 *
 * Deployment: DD06 (DEPLOYMENT_DOCTRINE 4.md per DEPLOYMENT_MANIFEST.md
 * Appendix B). Standalone canonical page; manuscript body inline (no content
 * module import). The manuscript body (Abstract through Appendix D) is the
 * supplied C023 Rev. 005c text, generated mechanically from the source file
 * (SHA-256 cbc773313cc893c0f6c12feca76bc3698edd26726b13ab632264a51fb43ba57e):
 * each text run is a string literal; LaTeX passes unchanged to KTex.
 * Editorial Notice, plate caption, Colophon and navigation are publication
 * apparatus, outside the manuscript.
 */

import Head from 'next/head'
import KTex from '../../../components/KTex'

const PAGE_TITLE = 'C023 — Intelligence in Service of Lawful Continuity — Standing State Press'
const PAGE_DESC =
  'C023 Rev. 005c integrates intelligence functionality into LRT/KPCS intersection governance: intelligence calculates what can be done with what is available; wisdom governs what should be done to keep the Traveler arriving alive. Published as a candidate constitutional synthesis. Freeze: HOLD. Execution authority: NOT CONFERRED.'
const SOCIAL_DESC =
  'Intelligence calculates what can be done with what is available. Wisdom governs what should be done to keep the Traveler arriving alive. Candidate publication · Execution authority not conferred.'
const PLATE_IMG = '/plates/p060-intelligence-in-service-of-lawful-continuity.png'
const PLATE_ROUTE = '/system/plates/intelligence-in-service-of-lawful-continuity'
const REG_ROUTE = '/system/registrations/ssp-c023-vr-011'

const mono = { fontFamily: 'monospace', fontSize: '0.85em', wordBreak: 'break-all' }
const headerLink = { color: 'var(--gold-dim)', fontFamily: 'var(--display)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none' }

export default function IntelligenceInServiceOfLawfulContinuity() {
  return (
    <>
      <Head>
        <title key="title">{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} key="description" />
        <link rel="canonical" href="https://standingstate.com/essays/canonical/intelligence-in-service-of-lawful-continuity" />
        <meta property="og:type" content="article" key="og:type" />
        <meta property="og:title" content={PAGE_TITLE} key="og:title" />
        <meta property="og:description" content={SOCIAL_DESC} key="og:description" />
        <meta property="og:image" content={'https://standingstate.com' + PLATE_IMG} key="og:image" />
        <meta name="twitter:title" content={PAGE_TITLE} key="twitter:title" />
        <meta name="twitter:description" content={SOCIAL_DESC} key="twitter:description" />
        <meta name="twitter:image" content={'https://standingstate.com' + PLATE_IMG} key="twitter:image" />
      </Head>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="wrap navInner">
          <a className="navMark" href="/">Standing State Press</a>
          <ul className="navLinks">
            <li><a href="/#system">System</a></li>
            <li><a href="/system/glossary">Glossary</a></li>
            <li><a href="/system/plates">Plates</a></li>
            <li><a href="/system/doctrine">Doctrine</a></li>
            <li><a href="/essays" style={{ color: 'var(--gold)' }}>Essays</a></li>
            <li><a href="/sources">Sources</a></li>
          </ul>
        </div>
      </nav>

      {/* ── HEADER ── */}
      <header className="glossHeader canonMonument">
        <div className="wrap">
          <div className="glossBreadcrumb">
            <a href="/">Standing State Press</a>
            <span className="glossBreadSep">→</span>
            <a href="/essays">Essays</a>
            <span className="glossBreadSep">→</span>
            <a href="/essays/canonical/the-constitution-of-productive-functionality">C022</a>
            <span className="glossBreadSep">→</span>
            <span style={{ color: 'var(--gold)' }}>C023</span>
          </div>
          <div className="glossEyebrow">
            C023 · CONSTITUTIONAL ARCHITECTURE · Rev. 005c · Candidate Publication
          </div>
          <h1 className="glossH1" id="essay-title">
            Intelligence in Service of Lawful Continuity
          </h1>
          <p className="glossIntro">
            The Integration of Intelligence Functionality into LRT/KPCS Intersection Governance.
          </p>
          <div className="essayStats">
            <span className="essayStat">C023</span>
            <span className="essayStatDiv">·</span>
            <span className="essayStat">CANDIDATE · FREEZE HOLD · EXECUTION AUTHORITY NOT CONFERRED</span>
            <span className="essayStatDiv">·</span>
            <span className="essayStat">Leon Powdar</span>
          </div>

          {/* ── Read / Mirror / Plate / Registration ── */}
          <div style={{ marginTop: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
            <a href="/essays/canonical/intelligence-in-service-of-lawful-continuity" style={{ ...headerLink, color: 'var(--gold)' }}>
              Read · Site
            </a>
            <span style={{ ...headerLink }}>Mirror · Pending</span>
            <a href={PLATE_ROUTE} style={headerLink}>P060 · Intelligence in Service of Lawful Continuity →</a>
            <a href={REG_ROUTE} style={headerLink}>Registration · SSP-C023-VR-011 →</a>
          </div>

          {/* ── Lineage strip ── */}
          <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--gray-lt)', lineHeight: 1.6 }}>
            Lineage: C021 → C022 → C023 &nbsp;·&nbsp; Predecessor: C022 · The Constitution of Productive Functionality
            &nbsp;·&nbsp; Architecture: TFAL → LRT → KPCS (King · Priest · Clairvoyant · Servant) → Engine 2
          </div>
        </div>
      </header>

      <span id="essay-reader-start" aria-hidden="true" />

      <article className="canonEssay" id="canonical-essay" itemScope itemType="https://schema.org/Article">
        <div className="wrap canonEssayWrap">

          <div className="canonEssayHeader">
            <div className="canonEssayNum">C023 · By Leon Powdar · Standing State Press</div>
            <div className="canonEssayRule" />
          </div>

          {/* ── CLASSIFICATION BLOCK — manuscript front matter, verbatim ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">STANDING STATE PRESS · C023 · CONSTITUTIONAL ARCHITECTURE</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara" style={{ fontWeight: 600 }}>{"Intelligence in Service of Lawful Continuity"}</p>
              <p className="canonEssayPara" style={{ fontStyle: 'italic' }}>{"The Integration of Intelligence Functionality into LRT/KPCS Intersection Governance"}</p>
              <p className="canonEssayPara"><strong>{"Standing State Press — Constitutional Architecture"}</strong></p>
              <p className="canonEssayPara"><strong>{"Author:"}</strong>{" Leon Powdar"}</p>
              <p className="canonEssayPara"><strong>{"ORCID:"}</strong>{" 0009-0004-1026-4357"}</p>
              <p className="canonEssayPara"><strong>{"Manuscript:"}</strong>{" C023 · Rev. 005c (author-ruled correction candidate)"}</p>
              <p className="canonEssayPara"><strong>{"Companion Constitutional Plate:"}</strong>{" P060"}</p>
              <p className="canonEssayPara"><strong>{"Date:"}</strong>{" December 3, 2026"}</p>
            </div>
          </div>

          {/* ── EDITORIAL NOTICE — publication apparatus, outside the manuscript (DD06 §19) ── */}
          <div className="plateDetailBlock" id="editorial-notice">
            <div className="plateDetailBlockLabel">Editorial Notice · Publication Standing</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">
                <strong>Author ruling, 19 December 2026.</strong> C023 Rev. 005c — <em>Intelligence in Service of Lawful Continuity</em> — and P060 candidate (d) are published as a <strong>candidate constitutional synthesis</strong>. The manuscript text below is unchanged.
              </p>
              <p className="canonEssayPara">
                As recorded in registration{' '}
                <a href={REG_ROUTE} style={{ color: 'var(--gold-dim)' }}>SSP-C023-VR-011</a> (5 December 2026), manuscript conformance (audit C23-B01–B24, 24/24; reviewer not blind) and the graphical conformance of P060 candidate (d) are <strong>source-reported</strong> as approved. Registration is not independent scientific validation.
              </p>
              <p className="canonEssayPara">
                The registration also records: LRT-IG-001A Rev. 003 original-source provenance <strong>OPEN</strong>; DIF-001 governing revision <strong>OPEN</strong>; independent executable replay <strong>NOT ESTABLISHED</strong>; live remote repository verification <strong>PENDING</strong>.
              </p>
              <p className="canonEssayPara">
                Publication is distinct from freeze, verification and execution authority. <strong>Freeze: HOLD.</strong> <strong>Execution authority: NOT CONFERRED.</strong>
              </p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>Dispositions adopted by author ruling, 19 December 2026</p>
              <p className="canonEssayPara">
                <strong>T1 — NSRL-11.</strong> For C023 only, NSRL-11 is defined by{' '}
                <a href="/essays/canonical/the-constitution-of-productive-functionality" style={{ color: 'var(--gold-dim)' }}>C022</a> §VIII <em>Non-Sacrifice</em> and §IX <em>Productive Investment</em>. Other uses of NSRL-11 are not superseded, including{' '}
                <a href="/essays/medium/the-mechanical-priority-of-being" style={{ color: 'var(--gold-dim)' }}>M056</a> §V and{' '}
                <a href="/system/interpretation" style={{ color: 'var(--gold-dim)' }}>/system/interpretation</a>.
              </p>
              <p className="canonEssayPara">
                <strong>T2 — Stopping reference.</strong> In §XI and A.10, <KTex math={"Q_{\\mathrm{stop}}(s)"} /> is the best admissible alternative that begins without the discretionary investigation under evaluation, accounting for immediate action, waiting and mandatory protection where applicable. The manuscript&rsquo;s statement that the stopping reference excludes the investigation being evaluated is retained; by itself it is not sufficient.
              </p>
              <p className="canonEssayPara" style={{ fontSize: '0.85em', color: 'var(--gray-lt)' }}>
                Sources: manuscript SHA-256 <span style={mono}>cbc773313cc893c0f6c12feca76bc3698edd26726b13ab632264a51fb43ba57e</span>. Plate: web rendition (1400 × 1532) of P060 candidate (d), source SHA-256{' '}
                <span style={mono}>1a78c48ec76d330fee4184ef10760914c878af1ee51ffb96a288a32c7067fe1c</span> (2808 × 3072); rendition SHA-256{' '}
                <span style={mono}>9ad15ad6d90d61b70531855090ea351137c620c213b52bcf27b8340bc803e687</span>.
              </p>
            </div>
          </div>

          {/* ── COMPANION PLATE P060 — before Abstract per DD06 §10 ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">Canonical Companion Plate — P060 (candidate d)</div>
            <div className="canonEssayBody">
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                <img
                  src={PLATE_IMG}
                  alt="P060 — Intelligence in Service of Lawful Continuity: the Apple as a lawful relationship trajectory, KPCS differentiated governance, and foundational extensions XIII–XVIII"
                  style={{ maxWidth: '100%', borderRadius: '4px' }}
                />
              </div>
              <p className="canonEssayPara" style={{ fontSize: '0.82rem', color: 'var(--gray-lt)', textAlign: 'center' }}>
                P060 · Intelligence in Service of Lawful Continuity · Companion architectural plate.
                The visual authority layer compresses the governing structure developed throughout this essay.{' '}
                <a href={PLATE_ROUTE} style={{ color: 'var(--gold)' }}>
                  View full plate →
                </a>
              </p>
            </div>
          </div>

          <section id="essay-body" itemProp="articleBody">

          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"Abstract"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"Intelligence, when considered independently of identity, purpose and governing restraint, can increase computational capability without necessarily increasing productive functionality. The capacity to calculate possibilities does not independently establish the authority to select or realize them."}</p>
              <p className="canonEssayPara">{"This thesis integrates intelligence functionality into the foundational architecture of the Lawful Relationship Trajectory (LRT) and its differentiated intersection governance, represented by the King, Priest, Clairvoyant and Servant (KPCS)."}</p>
              <p className="canonEssayPara">{"Beginning with The Fundamental Axiom of Life (TFAL), the thesis establishes the relationship between identity recognition, differentiation, boundary governance, creative computation and wisdom."}</p>
              <p className="canonEssayPara">{"The Apple scenario illustrates the formation, development, maturation, fulfillment, exhaustion and transition of relationships through spacetime. Within the foundational ontology of the Standing State, identities remain invariant while their realized relationships change."}</p>
              <p className="canonEssayPara">{"LRT concerns the lawfulness through which relationships become realized. This lawfulness precedes intelligence and remains independent of observer preference. Physics illustrates this principle: the laws governing a relationship do not change merely because an observer desires a different consequence."}</p>
              <p className="canonEssayPara">{"The blueprint of the King-of-Kind constitutes differentiated functionality, while the Marketplace supplies available Reality Contact. Intelligence calculates within their relationship."}</p>
              <p className="canonEssayPara">{"The architecture differentiates the ontological, constitutive, epistemic and governing layers of intersection governance. It further distinguishes structural constitution from operational information flow, computational intersections from physical advancement, productive admission from protective recovery, and information admission from outcome-driven information manipulation."}</p>
              <p className="canonEssayPara">{"Intelligence calculates what can be done with what is available. Wisdom governs what should be done to preserve the continuity of the Traveler arriving alive."}</p>
              <p className="canonEssayPara">{"The resulting architecture places intelligence in service of lawful continuity rather than establishing intelligence as an independent source of governing authority."}</p>
              <p className="canonEssayPara"><strong>{"Keywords:"}</strong>{" TFAL, identity invariance, nested identities, Lawful Relationship Trajectory, relationship exhaustion, KPCS, Intersection Reality Contact, intelligence, wisdom, productive sufficiency, robust viability, Engine 2."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"I. Identity Before Intelligence"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The foundational question of intelligence is not how much a system can calculate, but what its calculation serves."}</p>
              <p className="canonEssayPara">{"Before intelligence can exercise productive functionality, there must be a governing reference through which functionality acquires direction, differentiation and purpose."}</p>
              <p className="canonEssayPara">{"The Fundamental Axiom of Life establishes:"}</p>
              <p className="canonEssayPara"><strong>{"A becomes A because A knows that it is A."}</strong></p>
              <p className="canonEssayPara">{"TFAL places identity before expression."}</p>
              <p className="canonEssayPara">{"The invariant identity reference is expressed as:"}</p>
              <p className="canonEssayPara"><strong>{"I* = I*"}</strong></p>
              <p className="canonEssayPara">{"The identity of the Traveler is not determined anew at every intersection."}</p>
              <p className="canonEssayPara">{"Circumstances change. Available relationships change. The trajectory may change. These changes do not independently confer authority to rewrite the governing identity."}</p>
              <p className="canonEssayPara">{"Within the foundational ontology of the Standing State, identity is invariant independently of its particular realization within spacetime."}</p>
              <p className="canonEssayPara">{"Within spacetime, the blueprint of the King-of-Kind (KoK) is represented by Iᵏ."}</p>
              <p className="canonEssayPara">{"The blueprint constitutes differentiated functionality through which identity can participate in relationships."}</p>
              <p className="canonEssayPara">{"Intelligence is therefore not the origin of identity. It is functionality constituted in service of identity."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"II. TFAL — Differentiation as the Foundation of Relationship"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"For A to maintain its identity, A must remain differentiated from not-A."}</p>
              <p className="canonEssayPara">{"Let 𝒰 represent the relevant universe of differentiation."}</p>
              <p className="canonEssayPara"><strong>{"Aᶜ = 𝒰 ∖ A, and A ∩ Aᶜ = ∅."}</strong></p>
              <p className="canonEssayPara">{"This set relation records exclusive differentiation. It is true of any set and does not independently express self-knowledge, prove TFAL or establish consciousness."}</p>
              <p className="canonEssayPara">{"Within the proposed architecture, the identity's functional content is carried by the blueprint Iᵏ, while the Servant applies the constituted differentiation at the boundary."}</p>
              <p className="canonEssayPara">{"Differentiation does not establish hostility towards what is not A. Neither does it require isolation from the environment."}</p>
              <p className="canonEssayPara">{"Productive relationships become possible because differentiated entities can participate in exchange without necessarily surrendering their identities."}</p>
              <p className="canonEssayPara">{"A living cell provides an illustrative example. The cell receives nutrients, exchanges information and responds to environmental conditions while maintaining a differentiated boundary."}</p>
              <p className="canonEssayPara">{"Its continued functionality depends not upon eliminating everything outside itself, but upon governing its relationship with what is outside itself."}</p>
              <p className="canonEssayPara">{"TFAL supplies the foundational principle of this differentiation."}</p>
              <p className="canonEssayPara">{"The Servant expresses that principle at the intersection of Reality Contact."}</p>
              <p className="canonEssayPara">{"Identity recognition therefore becomes the foundation of relationship rather than a justification for isolation."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"III. LRT — Lawful Relationship Trajectory"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"III.A. Lawfulness Precedes Intelligence"}</p>
              <p className="canonEssayPara">{"The Lawful Relationship Trajectory concerns the law-governed realization of relationships through successive intersections within spacetime."}</p>
              <p className="canonEssayPara">{"The lawfulness of a relationship is not constituted by the observer's desire, preference or valuation."}</p>
              <p className="canonEssayPara">{"When differentiated identities participate in a relationship under particular conditions of Reality Contact, their realized consequences remain subject to the laws governing that relationship."}</p>
              <p className="canonEssayPara">{"Physics illustrates this principle. Its laws do not distinguish between persons according to their desires."}</p>
              <p className="canonEssayPara">{"Hydrogen and oxygen molecules may participate in a chemical relationship that produces water under suitable physical and chemical conditions."}</p>
              <p className="canonEssayPara"><strong>{"2H₂ + O₂ → 2H₂O"}</strong></p>
              <p className="canonEssayPara">{"The availability of suitable conditions, including the activation energy necessary for the reaction to proceed, affects its realization."}</p>
              <p className="canonEssayPara">{"The observer's preference does not rewrite the laws governing the reaction."}</p>
              <p className="canonEssayPara">{"The actual transition is law-governed. Within the mathematical architecture of the Standing State, M12 represents its computational model, the modeled state transition:"}</p>
              <p className="canonEssayPara"><strong>{"Xₜ₊₁ = f(Xₜ, a, d)."}</strong></p>
              <p className="canonEssayPara">{"Here, f is the declared transition model of the present realized conditions Xₜ, the participating action a and external contributions d. It may be incomplete or incorrect. The computational model is not equated with the governing laws of reality: LRT concerns the lawfulness of realized relationships, the Clairvoyant calculates representations of those relationships, and the Priest evaluates the adequacy of the evidence and the admissibility of participation."}</p>
              <p className="canonEssayPara">{"Where uncertainty is present, the applicable laws may determine a distribution of possible outcomes rather than one predetermined outcome."}</p>
              <p className="canonEssayPara">{"The law governing the relationship must remain differentiated from intelligence's calculation or model of that law."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"III.B. Blueprint and Marketplace"}</p>
              <p className="canonEssayPara">{"At each intersection, the Traveler encounters a particular configuration of available relationships."}</p>
              <p className="canonEssayPara">{"The blueprint constitutes functionality. The Marketplace supplies available Reality Contact."}</p>
              <p className="canonEssayPara">{"A blueprint may constitute the capability for a particular expression without the Marketplace presently supplying the conditions necessary for that expression."}</p>
              <p className="canonEssayPara">{"An apple seed may possess the biological potential for germination while encountering an environment that supplies insufficient water."}</p>
              <p className="canonEssayPara">{"The capability exists, but the necessary relationship is unavailable."}</p>
              <p className="canonEssayPara">{"Conversely, the availability of water does not independently establish that every differentiated system possesses the functionality of an apple seed."}</p>
              <p className="canonEssayPara">{"Neither the blueprint nor the Marketplace alone establishes the realized trajectory."}</p>
              <p className="canonEssayPara">{"LRT concerns their law-governed relationship through spacetime."}</p>
              <p className="canonEssayPara">{"Within KPCS, participation in these relationships is governed towards the King-of-Kind arriving alive."}</p>
              <p className="canonEssayPara">{"The trajectory is not necessarily a predetermined physical route."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"III.C. Lawfulness and Admissibility"}</p>
              <p className="canonEssayPara">{"The lawfulness of a realized relationship must remain differentiated from the admissibility of the Traveler's participation in that relationship."}</p>
              <p className="canonEssayPara">{"A physically law-governed consequence may be undesirable or inadmissible relative to a particular governing reference."}</p>
              <p className="canonEssayPara">{"The observer's evaluation does not independently constitute the relationship."}</p>
              <p className="canonEssayPara">{"Intelligence recognizes and calculates within the laws governing relationships."}</p>
              <p className="canonEssayPara">{"Wisdom governs participation within those relationships."}</p>
              <p className="canonEssayPara">{"KPCS does not confer lawfulness upon LRT."}</p>
              <p className="canonEssayPara">{"KPCS constitutes differentiated intersection governance within LRT."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"IV. The Apple — Formation, Fulfillment and Relationship Exhaustion"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The apple provides a foundational illustration of the Lawful Relationship Trajectory before intelligence functionality is introduced."}</p>
              <p className="canonEssayPara">{"Its development is not the product of an independently sovereign intelligence. It emerges through successive relationships between its biological constitution and the available conditions of its environment."}</p>
              <p className="canonEssayPara">{"Consider the trajectory from seed to tree, from tree to fruit, and from fruit towards the possibility of renewed propagation."}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Intersection"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Marketplace relationship"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Functional expression"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Formation"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Seed, soil, water and suitable temperature"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Germination"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Development"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Nutrients, sunlight, water and atmosphere"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Growth"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Differentiation"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Developing roots, trunk, branches and leaves"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Specialized functionality"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Reproduction"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Flowering and suitable pollination"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Fruit formation"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Maturation"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Continued resource exchange"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Fruit development and ripening"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Fulfillment"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Completion of relevant developmental functions"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Mature fruit and potentially viable seeds"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Exhaustion"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Cessation of conditions constituting a particular relationship"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Ending of that relationship"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Transition"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"New environmental and biological relationships"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Consumption, decomposition or possible propagation"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">{"The relationship between the developing apple and the tree permits the exchange of resources necessary for development."}</p>
              <p className="canonEssayPara">{"As the apple matures, the conditions and functionality of that relationship change."}</p>
              <p className="canonEssayPara">{"The apple may eventually separate from the tree."}</p>
              <p className="canonEssayPara">{"Separation may occur following maturation or under other environmental and biological conditions."}</p>
              <p className="canonEssayPara">{"The relationship remains law-governed regardless of whether an observer describes its consequence as desirable or undesirable."}</p>
              <p className="canonEssayPara"><strong>{"Relationship exhaustion does not independently constitute failure."}</strong></p>
              <p className="canonEssayPara">{"Fulfillment, damage and failure describe conditions or evaluations relative to a particular functional reference. They do not constitute separate kinds of LRT."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"IV.A. Invariant Identity and Nested Relationships"}</p>
              <p className="canonEssayPara">{"Consider the expression green apple."}</p>
              <p className="canonEssayPara">{"Within the foundational ontology of the Standing State, apple and green possess differentiated invariant identity references."}</p>
              <p className="canonEssayPara">{"The observer encounters their realized relationship within spacetime."}</p>
              <p className="canonEssayPara">{"The green apple represents a relationship between the identity of apple and the identity of green."}</p>
              <p className="canonEssayPara">{"As the apple ripens, the conditions constituting its relationship with green may cease to obtain, while a relationship with red becomes realized."}</p>
              <p className="canonEssayPara">{"The identity of green does not become red."}</p>
              <p className="canonEssayPara">{"The identity of the apple does not require reconstitution merely because its relational expression changes."}</p>
              <p className="canonEssayPara">{"Apple remains apple. Green remains green. Red remains red."}</p>
              <p className="canonEssayPara">{"What changes is the realized relationship between differentiated identities."}</p>
              <p className="canonEssayPara">{"The observer encounters identities nested within realized expressions."}</p>
              <p className="canonEssayPara">{"In this example, the apple carries the developmental blueprint of its kind, while green participates in its differentiated expression."}</p>
              <p className="canonEssayPara">{"The realized apple nevertheless remains a finite biological entity."}</p>
              <p className="canonEssayPara">{"Its decomposition cannot be treated as proof that the physical apple persists indefinitely."}</p>
              <p className="canonEssayPara">{"The distinction is between invariant identity references, the finite expression of the kind and the changing relationships through which that expression occurs."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"IV.B. Reality Contact and Observer Valuation"}</p>
              <p className="canonEssayPara">{"Consider a bruised apple."}</p>
              <p className="canonEssayPara">{"A merchant may evaluate the apple as having reduced commercial value."}</p>
              <p className="canonEssayPara">{"Another organism may encounter the same apple as a potential source of nourishment."}</p>
              <p className="canonEssayPara">{"These evaluations are relative to different governing references."}</p>
              <p className="canonEssayPara">{"The realized relationship does not independently change merely because the observers assign different values to it."}</p>
              <p className="canonEssayPara">{"Damage is a description of a realized condition relative to a reference."}</p>
              <p className="canonEssayPara">{"It is not an independent classification of LRT."}</p>
              <p className="canonEssayPara">{"The observer's valuation must remain differentiated from the relationship provided through Reality Contact."}</p>
              <p className="canonEssayPara">{"The Priest evaluates the significance of a realized relationship relative to the King-of-Kind arriving alive."}</p>
              <p className="canonEssayPara">{"LRT concerns the lawfulness of the relationship itself."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"IV.C. Exhaustion Is Relationship-Specific"}</p>
              <p className="canonEssayPara">{"A relationship becomes exhausted when the conditions constituting that particular realized relationship cease to obtain."}</p>
              <p className="canonEssayPara">{"The exhaustion of one relationship does not independently establish the exhaustion of every relationship available to the participating entities."}</p>
              <p className="canonEssayPara">{"The apple may separate from the tree and enter another relationship."}</p>
              <p className="canonEssayPara">{"It may become nourishment for another living organism."}</p>
              <p className="canonEssayPara">{"Its decomposition may contribute materials to environmental processes."}</p>
              <p className="canonEssayPara">{"Under suitable conditions, a viable seed may initiate another developmental trajectory."}</p>
              <p className="canonEssayPara">{"These subsequent relationships are not guaranteed merely because the preceding relationship has ended."}</p>
              <p className="canonEssayPara">{"They remain conditioned by Reality Contact."}</p>
              <p className="canonEssayPara">{"The ending of one relationship can establish the availability of another without establishing that the same individual organism continues indefinitely."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"IV.D. Exhaustion and Knowledge of Exhaustion"}</p>
              <p className="canonEssayPara">{"The existence or cessation of a realized relationship is distinct from the observer's knowledge of that relationship."}</p>
              <p className="canonEssayPara">{"The conditions constituting a relationship may cease to obtain before the observer possesses sufficient evidence to establish that cessation."}</p>
              <p className="canonEssayPara">{"Conversely, the observer may prematurely conclude that a relationship has ended when its constituting conditions remain present."}</p>
              <p className="canonEssayPara">{"Evidence sufficiency therefore belongs to the recognition and evaluation of exhaustion, not to the definition of LRT."}</p>
              <p className="canonEssayPara">{"Persistence of an observed condition, additional investigation and independent verification may be required according to the governing context."}</p>
              <p className="canonEssayPara">{"The absence of an identified continuation does not independently establish relationship exhaustion."}</p>
              <p className="canonEssayPara">{"The ending of a realized relationship at one intersection does not independently establish its permanent impossibility at subsequent intersections."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"IV.E. Governed Transition"}</p>
              <p className="canonEssayPara">{"Wisdom governs whether participation in a relationship should be maintained, restored, restrained or discontinued."}</p>
              <p className="canonEssayPara">{"Where a relationship has fulfilled its function, continued participation may become unnecessary."}</p>
              <p className="canonEssayPara">{"Where functionality is impaired but recoverable, restoration may remain productive."}</p>
              <p className="canonEssayPara">{"Where continued participation would compromise the governing purpose, restraint or separation may become necessary."}</p>
              <p className="canonEssayPara">{"These are determinations of admissibility and productive functionality."}</p>
              <p className="canonEssayPara">{"They do not redefine the lawfulness of the realized relationship."}</p>
              <p className="canonEssayPara">{"The exhaustion of a relationship does not independently establish the exhaustion of the governing purpose."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"V. KPCS — Differentiated Intersection Governance"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"Intersection governance is constituted through four differentiated offices."}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Office"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Differentiated functionality"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"King"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Blueprint of the King-of-Kind"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Priest"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Wisdom, audit and surrender to the KoK arriving alive"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Clairvoyant"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Creative intelligence and calculation"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Servant"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Intersection Reality Contact and differentiated boundary governance"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">{"The Marketplace represents the available field of Reality Contact."}</p>
              <p className="canonEssayPara">{"These offices do not constitute four competing authorities."}</p>
              <p className="canonEssayPara">{"They constitute differentiated functions within one integrated intersection-governance architecture."}</p>
              <p className="canonEssayPara">{"Each office preserves its own jurisdiction while contributing to the continuity of the Traveler."}</p>
              <p className="canonEssayPara">{"The King does not replace the Marketplace."}</p>
              <p className="canonEssayPara">{"The Servant does not calculate the trajectory."}</p>
              <p className="canonEssayPara">{"The Clairvoyant does not acquire authority through its calculations."}</p>
              <p className="canonEssayPara">{"The Priest does not surrender the governing reference to computational capability."}</p>
              <p className="canonEssayPara">{"Their differentiated relationship constitutes the governance of the intersection."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"V.A. Four Differentiated Layers"}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Layer"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Function"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Representation"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Ontological"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Law-governed realization of relationships"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"LRT"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Constitutive"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Differentiated identity and functionality"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"King"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Epistemic"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Information admission and calculation"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Servant and Clairvoyant"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Governing"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Evaluation, admissibility and selection"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Priest"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">{"These layers distinguish the lawfulness of reality from the functionality, knowledge and governing decisions of the participating system."}</p>
              <p className="canonEssayPara">{"They do not introduce additional operational relationships between the offices."}</p>
              <p className="canonEssayPara">{"The Apple scenario illustrates the foundational relationship between constitution and availability."}</p>
              <p className="canonEssayPara">{"KPCS supplies the differentiated governance architecture through which an intelligent system may evaluate and participate in such relationships."}</p>
              <p className="canonEssayPara">{"This conceptual mapping does not require attributing conscious intelligence or literal KPCS offices to an apple."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"VI. The King — Structural Constitution"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The King represents the blueprint of the King-of-Kind within spacetime."}</p>
              <p className="canonEssayPara">{"The blueprint constitutes what the differentiated system is capable of doing."}</p>
              <p className="canonEssayPara">{"It establishes the functional architecture through which the system recognizes, receives, calculates and participates in relationships."}</p>
              <p className="canonEssayPara">{"Two structural relationships follow within the KPCS architecture:"}</p>
              <ul className="canonEssayPara" style={{ paddingLeft: '1.4rem', margin: '0.8rem 0' }}>
                <li style={{ marginBottom: '0.35rem' }}>{"The King builds the Servant."}</li>
                <li style={{ marginBottom: '0.35rem' }}>{"The King builds the Clairvoyant."}</li>
              </ul>
              <p className="canonEssayPara">{"The blueprint constitutes the Servant's boundary functionality and the Clairvoyant's computational functionality."}</p>
              <p className="canonEssayPara">{"These are structural relationships rather than additional operational information channels."}</p>
              <p className="canonEssayPara">{"A biological analogy illustrates this distinction."}</p>
              <p className="canonEssayPara">{"Genetic and developmental processes contribute to the formation of cellular receptors and signalling networks."}</p>
              <p className="canonEssayPara">{"The receptors determine aspects of what the cell can receive, while the signalling network determines aspects of how received information can be processed."}</p>
              <p className="canonEssayPara">{"The structural constitution of these functions does not establish what environmental signals are presently available."}</p>
              <p className="canonEssayPara">{"Likewise, the constitution of an apple seed does not independently supply the water necessary for germination."}</p>
              <p className="canonEssayPara">{"The blueprint constitutes capability."}</p>
              <p className="canonEssayPara">{"The Marketplace conditions availability."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"VII. The Servant — Intersection Reality Contact"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The Servant maintains the differentiation of A from not-A at the boundary of the intersection."}</p>
              <p className="canonEssayPara">{"Its jurisdiction concerns what the Marketplace provides and what may cross into the differentiated system according to its constituted boundary condition."}</p>
              <p className="canonEssayPara">{"The Servant is not responsible for calculating which trajectory the Traveler should follow."}</p>
              <p className="canonEssayPara">{"Neither is the Servant responsible for determining whether the Traveler ultimately arrives alive."}</p>
              <p className="canonEssayPara">{"Its functionality is boundary governance."}</p>
              <p className="canonEssayPara">{"Let ℳₜ represent the information available from the Marketplace at intersection t."}</p>
              <p className="canonEssayPara">{"Let Bₛ(e; Iᵏ) represent the boundary condition constituted by the blueprint."}</p>
              <p className="canonEssayPara">{"The information admitted through the Servant is:"}</p>
              <p className="canonEssayPara"><strong>{"Eₜ = {e ∈ ℳₜ : Bₛ(e; Iᵏ) = 1}."}</strong></p>
              <p className="canonEssayPara">{"The Servant cannot present unavailable information as established Reality Contact."}</p>
              <p className="canonEssayPara">{"Equally, boundary governance must not become the exclusion of inconvenient evidence merely because that evidence challenges an anticipated outcome."}</p>
              <p className="canonEssayPara">{"The presence of insufficient water, disease, environmental disturbance or evidence concerning relationship exhaustion may be necessary information even when it contradicts a desired trajectory."}</p>
              <p className="canonEssayPara">{"Neither the Clairvoyant's calculated possibilities nor the Priest's optimization objective constitutes an input to the Servant's boundary predicate."}</p>
              <p className="canonEssayPara">{"Holding the blueprint and presented evidence constant, variation in downstream preferences must not alter the boundary decision."}</p>
              <p className="canonEssayPara">{"This independence does not prohibit the acquisition of additional admissible information at subsequent computational intersections."}</p>
              <p className="canonEssayPara">{"It prohibits the manipulation of information admission to manufacture a preferred result."}</p>
              <p className="canonEssayPara">{"Servant independence is a necessary safeguard against outcome-driven information manipulation. It does not independently guarantee evidence completeness or eliminate every possible source of bias."}</p>
              <p className="canonEssayPara">{"The Servant maintains differentiation, not confirmation bias."}</p>
              <p className="canonEssayPara">{"Information concerning not-A may cross the boundary according to its constituted conditions without A surrendering its identity."}</p>
              <p className="canonEssayPara">{"Through this function, TFAL becomes operationally expressed at the intersection."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"VIII. The Clairvoyant — Bounded Creative Intelligence"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The Clairvoyant represents the creative computational functionality of KPCS."}</p>
              <p className="canonEssayPara">{"Its method of calculation is constituted by the blueprint. Its operational information is supplied through the Servant."}</p>
              <p className="canonEssayPara">{"The Clairvoyant is built by the King but operationally informed by admitted Reality Contact."}</p>
              <p className="canonEssayPara">{"Its creativity is restrained by two conditions:"}</p>
              <ol className="canonEssayPara" style={{ paddingLeft: '1.4rem', margin: '0.8rem 0' }}>
                <li style={{ marginBottom: '0.35rem' }}>{"What the blueprint permits the system to do."}</li>
                <li style={{ marginBottom: '0.35rem' }}>{"What the available Reality Contact supports."}</li>
              </ol>
              <p className="canonEssayPara">{"The intersection provides what is available."}</p>
              <p className="canonEssayPara">{"The blueprint establishes what can be done with it."}</p>
              <p className="canonEssayPara">{"The Clairvoyant calculates accordingly."}</p>
              <p className="canonEssayPara">{"This relationship has a conceptual precedent in James J. Gibson's ecological account of affordances, in which environmental opportunities depend upon the relationship between environmental conditions and an organism's capabilities."}</p>
              <p className="canonEssayPara">{"Within LRT/KPCS, the computational domain is represented as the intersection between blueprint-supported functionality and relationships afforded by admitted Reality Contact."}</p>
              <p className="canonEssayPara"><strong>{"Ωₜᴴ = ℱ(Iᵏ) ∩ 𝔄(Eₜ, R̂C_{t:t+H})."}</strong></p>
              <p className="canonEssayPara">{"Here, R̂C_{t:t+H} represents forecast Reality Contact over the horizon [t, t+H]. It remains differentiated from the admitted information Eₜ (Appendix A.4)."}</p>
              <p className="canonEssayPara">{"Here, H represents the declared computational horizon."}</p>
              <p className="canonEssayPara">{"The Clairvoyant's calculated possibilities are represented by:"}</p>
              <p className="canonEssayPara"><strong>{"𝔓ₜ = 𝒞_{Iᵏ,H}(Eₜ) ⊆ Ωₜᴴ."}</strong></p>
              <p className="canonEssayPara">{"The horizon permits evidence-supported anticipation without permitting predictions to be represented as established Reality Contact."}</p>
              <p className="canonEssayPara">{"For example, intelligence may calculate the conditions under which an apple tree could receive additional water, recover from environmental stress or complete fruit maturation."}</p>
              <p className="canonEssayPara">{"It must distinguish the predicted availability of those conditions from their established availability."}</p>
              <p className="canonEssayPara">{"Creativity may discover relationships not previously realized. However, such possibilities must remain supported by the declared blueprint, evidence and assumptions."}</p>
              <p className="canonEssayPara">{"The Clairvoyant is not required to calculate every conceivable relationship in existence."}</p>
              <p className="canonEssayPara">{"Its responsibility is sufficient productive calculation within the governed intersection."}</p>
              <p className="canonEssayPara">{"The calculated possibility set need not be exhaustive. Computational limitations, uncertainty and incomplete search coverage must be declared rather than concealed."}</p>
              <p className="canonEssayPara">{"The Clairvoyant's model of a relationship may be incomplete or incorrect."}</p>
              <p className="canonEssayPara">{"The governing laws of the realized relationship do not become incorrect merely because the calculation fails to represent them."}</p>
              <p className="canonEssayPara">{"Intelligence does not originate the Lawful Relationship Trajectory."}</p>
              <p className="canonEssayPara">{"It calculates possibilities within it."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"IX. The Priest — Wisdom Through Surrender"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The Priest receives the governing reference from the King and the calculated possibilities from the Clairvoyant."}</p>
              <p className="canonEssayPara">{"Its governing allegiance is not to the calculation."}</p>
              <p className="canonEssayPara">{"The Priest surrenders to the King-of-Kind arriving alive."}</p>
              <p className="canonEssayPara">{"This surrender establishes the distinction between intelligence and wisdom."}</p>
              <p className="canonEssayPara">{"Intelligence determines what may be possible."}</p>
              <p className="canonEssayPara">{"Wisdom determines which possibility may admissibly serve the continuity of the Traveler."}</p>
              <p className="canonEssayPara">{"The Priest first establishes admissibility:"}</p>
              <p className="canonEssayPara"><strong>{"𝒮ₜ = {p ∈ 𝔓ₜ : Γₜ(p; Iᵏ) = 1}."}</strong></p>
              <p className="canonEssayPara">{"The admission function Γ includes the governing requirements of identity consistency, lawful authority, protection and robust viability."}</p>
              <p className="canonEssayPara">{"Only after admission may productive selection occur."}</p>
              <p className="canonEssayPara">{"A candidate mathematical expression of the Priest's surrender is the lexicographic maximization of the arriving-alive objective over the admissible set."}</p>
              <p className="canonEssayPara">{"The proposed objective is the ordered tuple:"}</p>
              <p className="canonEssayPara"><strong>{"J_AA(p; Iᵏ) = (q_AA(p; Iᵏ), m_viability(p), −R(p))."}</strong></p>
              <p className="canonEssayPara">{"The components represent:"}</p>
              <ul className="canonEssayPara" style={{ paddingLeft: '1.4rem', margin: '0.8rem 0' }}>
                <li style={{ marginBottom: '0.35rem' }}>{"Estimated probability of arriving alive within the declared mission horizon."}</li>
                <li style={{ marginBottom: '0.35rem' }}>{"Declared viability margin."}</li>
                <li style={{ marginBottom: '0.35rem' }}>{"Negative resource expenditure."}</li>
              </ul>
              <p className="canonEssayPara">{"The first differing component determines the ordering."}</p>
              <p className="canonEssayPara">{"Among equally ranked arrival probabilities, the greater viability margin takes precedence."}</p>
              <p className="canonEssayPara">{"Among possibilities equal in both preceding components, the lower resource expenditure takes precedence."}</p>
              <p className="canonEssayPara">{"Any alternative permitting trade-offs between these objectives must be explicitly declared through accountable judgment."}</p>
              <p className="canonEssayPara">{"The objective remains a candidate implementation of Priest surrender, not a universal mathematical definition of wisdom."}</p>
              <p className="canonEssayPara">{"Probability estimation, viability margins, resource valuation, tie handling and the existence of an optimum require implementation-specific definition."}</p>
              <p className="canonEssayPara">{"The Priest evaluates evidence concerning the availability, continuation and exhaustion of relationships."}</p>
              <p className="canonEssayPara">{"It must distinguish established conditions from insufficient knowledge of those conditions."}</p>
              <p className="canonEssayPara">{"It may govern continuation, preservation, restoration or release according to the intersection."}</p>
              <p className="canonEssayPara">{"The Priest does not govern the laws of Reality Contact."}</p>
              <p className="canonEssayPara">{"It governs the Traveler's participation in relationships according to Reality Contact."}</p>
              <p className="canonEssayPara">{"The Priest's surrender is not passivity."}</p>
              <p className="canonEssayPara">{"It is the active governance of available capability under an invariant reference."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"X. Preservation Before Productive Advancement"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The Traveler's continuation cannot be reduced to uninterrupted forward movement."}</p>
              <p className="canonEssayPara">{"There are intersections at which advancement would compromise the conditions necessary for continued life or functionality."}</p>
              <p className="canonEssayPara">{"At such intersections, preservation or restoration may take precedence over productive advancement."}</p>
              <p className="canonEssayPara">{"Let 𝒦 represent the declared viability kernel."}</p>
              <p className="canonEssayPara">{"Productive admission requires both present viability and robust successor viability."}</p>
              <p className="canonEssayPara"><strong>{"Xₜ ∈ 𝒦 ∧ [∀d ∈ 𝒟ₜ(Xₜ): fₜ(Xₜ, p, d) ∈ 𝒦]."}</strong></p>
              <p className="canonEssayPara">{"This robust viability condition is a refinement of M15 — Unified constitutional admission — rather than an identical reproduction. It adds present viability Xₜ ∈ 𝒦, a state-dependent disturbance domain 𝒟ₜ(Xₜ) and a time-indexed model fₜ, where the candidate p occupies the role of the action a in M12 and M15."}</p>
              <p className="canonEssayPara">{"The disturbance domain must be nonempty."}</p>
              <p className="canonEssayPara">{"This condition is necessary for productive admission but does not replace other constitutional, evidentiary or jurisdictional requirements."}</p>
              <p className="canonEssayPara">{"The assurance remains conditional upon the validity of the model, the disturbance envelope and the applicable temporal safety conditions."}</p>
              <p className="canonEssayPara">{"When the Traveler is outside the viability kernel, productive authorization remains withheld."}</p>
              <p className="canonEssayPara">{"Independently established protective and restorative functionality may nevertheless remain available."}</p>
              <p className="canonEssayPara">{"Recovery must be governed through its own admissibility conditions, including avoidance of prohibited states and evidence-supported return towards viability."}</p>
              <p className="canonEssayPara">{"The nominal viability kernel and emergency recovery domain must be defined consistently."}</p>
              <p className="canonEssayPara">{"Recovery outside a maximal invariant kernel cannot simply be presumed possible under the same action domain and safety conditions."}</p>
              <p className="canonEssayPara">{"Where recovery cannot be established, the system must not fabricate assurance."}</p>
              <p className="canonEssayPara">{"Where observed consequences invalidate the declared model, the affected assurance must be withdrawn and the protective disposition reassessed."}</p>
              <p className="canonEssayPara">{"This distinction prevents a productive HOLD from becoming the abandonment of the Traveler."}</p>
              <p className="canonEssayPara">{"Relationship exhaustion must remain differentiated from temporary impairment and incomplete knowledge."}</p>
              <p className="canonEssayPara">{"The absence of an identified productive continuation does not independently prove that every possible restorative relationship is unavailable."}</p>
              <p className="canonEssayPara">{"The governing purpose is not productivity at any cost."}</p>
              <p className="canonEssayPara">{"It is the King-of-Kind arriving alive."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"XI. The Economy of Intelligence"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"Intelligence consumes resources."}</p>
              <p className="canonEssayPara">{"Calculation requires time, energy, attention, memory and functional capacity."}</p>
              <p className="canonEssayPara">{"Consequently, intelligence cannot be exempt from the governing distinction between productive investment and sacrifice."}</p>
              <p className="canonEssayPara">{"M10 — Incremental productive investment — expresses productive expenditure as:"}</p>
              <p className="canonEssayPara"><strong>{"𝒫 = ΔV − λΔR."}</strong></p>
              <p className="canonEssayPara">{"Additional computation constitutes productive investment when its additional governed return justifies its additional resource expenditure."}</p>
              <p className="canonEssayPara">{"Computational activity without sufficient productive return becomes unproductive expenditure."}</p>
              <p className="canonEssayPara">{"Computing outside the declared functional and evidentiary domain is outside the current computational scope."}</p>
              <p className="canonEssayPara">{"This does not establish that such computation is universally worthless; another lawfully constituted research or verification purpose may justify a different domain."}</p>
              <p className="canonEssayPara">{"However, insufficient computation may also generate avoidable loss."}</p>
              <p className="canonEssayPara">{"The governing principle is therefore not minimal computation, but sufficient productive computation."}</p>
              <p className="canonEssayPara">{"Rule 19 restrains unnecessary expenditure without authorizing premature closure."}</p>
              <p className="canonEssayPara">{"Complementary investigations may possess productive value collectively even when their individual value is insufficient."}</p>
              <p className="canonEssayPara">{"The candidate LRT-IG formulation compares an investigation policy with stopping:"}</p>
              <p className="canonEssayPara"><strong>{"Δπ(s) = Qπ(s) − Q_stop(s)."}</strong></p>
              <p className="canonEssayPara">{"The stopping reference excludes the investigation being evaluated."}</p>
              <p className="canonEssayPara">{"The comparison must account for temporal expenditure, direct resource cost, changing opportunities and the consequences of delaying a decision without double-counting the same expenditure."}</p>
              <p className="canonEssayPara">{"An investigation that unnecessarily delays the recognition of relationship exhaustion may consume resources without preserving functionality."}</p>
              <p className="canonEssayPara">{"An investigation that discovers a previously unrecognized restorative relationship may justify additional expenditure."}</p>
              <p className="canonEssayPara">{"Intelligence must therefore govern not only what it investigates, but how much investigation is sufficient and when further investigation should cease."}</p>
              <p className="canonEssayPara">{"Limited lookahead may support this determination, but does not independently establish global optimality."}</p>
              <p className="canonEssayPara">{"Mandatory verification remains a governing obligation."}</p>
              <p className="canonEssayPara">{"Its elimination cannot be justified merely by an immediate reduction in computational expenditure."}</p>
              <p className="canonEssayPara">{"Where mandatory verification cannot be completed, the affected authorization must remain withheld."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"XII. Structural and Operational Relationships"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The complete foundational office geometry distinguishes structural constitution from operational information flow."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"Operational relationships"}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Relationship"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Function"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"King → Priest"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Governing reference"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Servant → Clairvoyant"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Information admitted according to the boundary condition"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Clairvoyant → Priest"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Calculated possibilities"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"Structural relationships"}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Relationship"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Function"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"King builds Servant"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Constitution of boundary functionality"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"King builds Clairvoyant"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Constitution of computational functionality"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">{"The structural relationships constitute differentiated functionality."}</p>
              <p className="canonEssayPara">{"The operational relationships govern the application of that functionality at the intersection."}</p>
              <p className="canonEssayPara">{"No additional live King-to-Clairvoyant information channel is required by this office geometry."}</p>
              <p className="canonEssayPara">{"The Clairvoyant's method is constituted by the blueprint, while its operational information is supplied through the Servant."}</p>
              <p className="canonEssayPara">{"The Servant's boundary predicate remains independent of downstream candidates and objectives."}</p>
              <p className="canonEssayPara">{"This differentiation prevents computational intelligence from acquiring governing authority merely through its ability to calculate."}</p>
              <p className="canonEssayPara">{"Capability remains distinguishable from jurisdiction."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"XIII. Intelligence Through Successive Intersections"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The integration of intelligence into LRT/KPCS establishes a candidate architecture for recursive governed computation."}</p>
              <p className="canonEssayPara">{"At each intersection, the Marketplace supplies available Reality Contact."}</p>
              <p className="canonEssayPara">{"The Servant governs information crossing."}</p>
              <p className="canonEssayPara">{"The Clairvoyant calculates within the constituted functional domain."}</p>
              <p className="canonEssayPara">{"The Priest applies wisdom through surrender to the KoK arriving alive."}</p>
              <p className="canonEssayPara">{"The realized continuation establishes the conditions of another intersection."}</p>
              <p className="canonEssayPara">{"However, a computational intersection must remain distinguishable from physical advancement."}</p>
              <p className="canonEssayPara">{"When the available calculation is insufficient to establish admissibility, the Priest may withhold authorization."}</p>
              <p className="canonEssayPara">{"Further investigation and calculation may occur before the Traveler physically advances."}</p>
              <p className="canonEssayPara">{"Such investigation must remain within the governed computational domain, incorporating additional admissible information or justified refinement of the existing calculation."}</p>
              <p className="canonEssayPara">{"Repetition alone does not establish that an omission has been corrected."}</p>
              <p className="canonEssayPara">{"Computational intersections themselves consume time and resources."}</p>
              <p className="canonEssayPara">{"The Traveler may remain physically stationary while the surrounding Marketplace changes."}</p>
              <p className="canonEssayPara"><strong>{"Physical stillness does not imply temporal or computational stillness."}</strong></p>
              <p className="canonEssayPara">{"The Apple scenario illustrates this distinction."}</p>
              <p className="canonEssayPara">{"An observer may continue calculating the conditions necessary for successful fruit maturation while the biological processes and environmental conditions of the apple tree continue to change."}</p>
              <p className="canonEssayPara">{"The investigation does not suspend the trajectory of Reality Contact."}</p>
              <p className="canonEssayPara">{"Consequently, further investigation must remain subject to productive sufficiency, temporal expenditure and mandatory verification."}</p>
              <p className="canonEssayPara">{"The mechanism for initiating and governing additional investigation must preserve the established office jurisdictions and the independence of the Servant's boundary predicate."}</p>
              <p className="canonEssayPara">{"The system need not calculate the entirety of an indefinite future before participating in the present intersection."}</p>
              <p className="canonEssayPara">{"It must calculate sufficiently within its declared horizon while preserving the conditions necessary to encounter subsequent intersections."}</p>
              <p className="canonEssayPara">{"Reality Contact remains the boundary between calculated possibility and realized consequence."}</p>
              <p className="canonEssayPara">{"Authorization does not establish successful realization."}</p>
              <p className="canonEssayPara">{"Successful realization must be established through Reality Contact."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"XIV. Self-Witness and Functional Recognition"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"TFAL also establishes a conceptual connection to Self-Witness."}</p>
              <p className="canonEssayPara">{"The recognition of A as A supplies the foundation for differentiating A from not-A."}</p>
              <p className="canonEssayPara">{"Within a living system, differentiated boundary mechanisms may illustrate functional self-recognition."}</p>
              <p className="canonEssayPara">{"Within a computational system, identity references and boundary conditions may provide an engineered representation of differentiated recognition."}</p>
              <p className="canonEssayPara">{"However, functional recognition does not independently establish consciousness."}</p>
              <p className="canonEssayPara">{"Neither the Apple scenario nor the cellular analogy constitutes empirical proof of conscious self-knowledge."}</p>
              <p className="canonEssayPara">{"The relationship between identity recognition, Self-Witness and conscious experience remains a distinct scientific inquiry."}</p>
              <p className="canonEssayPara">{"The constitutional architecture does not require an unsupported claim of consciousness to establish the necessity of identity-consistent boundary governance."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"XV. Engine 2 — Computational Realization"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"Engine 2 represents a proposed computational realization of the differentiated governance architecture."}</p>
              <p className="canonEssayPara">{"Its research programs develop particular functions without establishing independent constitutional authorities."}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Research architecture"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Differentiated contribution"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"TFAL"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"The Fundamental Axiom of Life"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"LRT/KPCS"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Foundational Intersection Governance"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"NSRL-11"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Non-sacrificial governing restraint"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Rule 19"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Productive sufficiency"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"DIF-001"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Differentiation of creative and audit inference"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"LRT-IG-001"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Productive information governance"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"IGPS"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Identity and authority governance"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"ICLA-001"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Intelligent computational resource allocation"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"CEG-001"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Computational engineering governance"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"LIGHT-001"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Physical computational efficiency research"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">{"The integration of these functions does not require the governing identity of Engine 2 to change."}</p>
              <p className="canonEssayPara">{"Functional capability may expand while the governing identity and authority boundaries remain invariant."}</p>
              <p className="canonEssayPara">{"The architecture therefore distinguishes the growth of intelligence from the expansion of jurisdiction."}</p>
              <p className="canonEssayPara">{"An increase in computational capability does not independently authorize an increase in governing authority."}</p>
              <p className="canonEssayPara">{"Productive execution requires both current admission and independently established authorization."}</p>
              <p className="canonEssayPara">{"No execution path may bypass these conditions."}</p>
              <p className="canonEssayPara">{"The computational realization must distinguish the actual governing dynamics from its computational representation of those dynamics."}</p>
              <p className="canonEssayPara">{"A generated engineering design does not acquire physical validity merely because its numerical representation satisfies a computational model."}</p>
              <p className="canonEssayPara">{"The adequacy of the model must remain subject to independent verification and Reality Contact."}</p>
              <p className="canonEssayPara">{"The computational realization must also distinguish realized relationship exhaustion from temporary unavailability, incomplete investigation, functional impairment and inadmissible participation."}</p>
              <p className="canonEssayPara">{"These determinations require evidence. They cannot be established merely through the absence of a generated alternative."}</p>
              <p className="canonEssayPara">{"These requirements are architectural obligations."}</p>
              <p className="canonEssayPara">{"Their implementation must be independently verified rather than presumed from their declaration."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"XVI. Constitutional Synthesis"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The integration of intelligence functionality into LRT/KPCS establishes intelligence as differentiated service within lawful continuity."}</p>
              <p className="canonEssayPara">{"TFAL establishes the foundational principle of identity recognition."}</p>
              <p className="canonEssayPara">{"LRT concerns the law-governed realization of relationships through spacetime."}</p>
              <p className="canonEssayPara">{"The King constitutes the blueprint of the kind."}</p>
              <p className="canonEssayPara">{"The Marketplace supplies available Reality Contact."}</p>
              <p className="canonEssayPara">{"The Servant maintains the differentiation of A from not-A through its constituted boundary condition."}</p>
              <p className="canonEssayPara">{"The Clairvoyant calculates the possibilities afforded by the relationship between the blueprint and admitted Marketplace information."}</p>
              <p className="canonEssayPara">{"The Priest applies wisdom through surrender to the King-of-Kind arriving alive."}</p>
              <p className="canonEssayPara">{"The Apple illustrates that lawful continuity does not require the indefinite preservation of every relationship."}</p>
              <p className="canonEssayPara">{"Identities may participate in successive realized relationships without requiring their invariant identity references to change."}</p>
              <p className="canonEssayPara">{"A relationship may form, develop, mature, fulfill a function, become exhausted and establish the conditions for another relationship."}</p>
              <p className="canonEssayPara">{"The observer's valuation does not independently constitute the lawfulness of these relationships."}</p>
              <p className="canonEssayPara">{"The architecture does not oppose creativity. It provides creativity with a productive domain."}</p>
              <p className="canonEssayPara">{"It does not oppose computational growth. It subjects computational growth to productive sufficiency."}</p>
              <p className="canonEssayPara">{"It does not oppose advancement. It places advancement within the conditions necessary for continued life and functionality."}</p>
              <p className="canonEssayPara">{"It does not require the preservation of an exhausted relationship merely because that relationship was previously productive."}</p>
              <p className="canonEssayPara">{"Intelligence is therefore neither sovereign nor purposeless."}</p>
              <p className="canonEssayPara">{"It is differentiated functionality in service of lawful continuity."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"Conclusion — The Traveler Arriving Alive"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The measure of intelligence cannot be established solely through the quantity of its calculations."}</p>
              <p className="canonEssayPara">{"Its productive significance emerges through the relationship between what is available, what can be done, what may admissibly be chosen and what preserves the continuity of the Traveler."}</p>
              <p className="canonEssayPara">{"The Marketplace provides availability."}</p>
              <p className="canonEssayPara">{"The blueprint constitutes functionality."}</p>
              <p className="canonEssayPara">{"The Servant governs the boundary."}</p>
              <p className="canonEssayPara">{"The Clairvoyant calculates."}</p>
              <p className="canonEssayPara">{"The Priest surrenders through wisdom."}</p>
              <p className="canonEssayPara">{"The Lawful Relationship Trajectory continues."}</p>
              <p className="canonEssayPara">{"The exhaustion of one relationship may establish the conditions for another."}</p>
              <p className="canonEssayPara">{"Wisdom must recognize not only when participation in a relationship should begin or continue, but also when restoration, restraint or transition becomes appropriate."}</p>
              <p className="canonEssayPara"><strong>{"Intelligence calculates what can be done with what is available. Wisdom governs what should be done to keep the Traveler arriving alive."}</strong></p>
              <p className="canonEssayPara">{"The Traveler does not arrive alive because Reality Contact conforms to desire."}</p>
              <p className="canonEssayPara">{"The Traveler arrives alive through participation governed according to the lawfulness of reality."}</p>
              <p className="canonEssayPara">{"Identity remains the invariant governing reference throughout the changing intersections."}</p>
              <p className="canonEssayPara"><strong>{"I* = I*"}</strong></p>
              <p className="canonEssayPara">{"The governing purpose is not intelligence for the sake of intelligence."}</p>
              <p className="canonEssayPara">{"It is intelligence in service of lawful continuity."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"Foundational Declaration"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The Fundamental Axiom of Life establishes identity before expression."}</p>
              <p className="canonEssayPara">{"LRT concerns lawful relational continuity through spacetime."}</p>
              <p className="canonEssayPara">{"KPCS establishes the differentiated governance of intersections."}</p>
              <p className="canonEssayPara">{"Identities remain invariant while their realized relationships change."}</p>
              <p className="canonEssayPara">{"The lawfulness of a realized relationship does not depend upon the observer's preference."}</p>
              <p className="canonEssayPara">{"Relationship exhaustion concerns the cessation of its constituting conditions."}</p>
              <p className="canonEssayPara">{"The recognition and valuation of that exhaustion remain differentiated from the relationship itself."}</p>
              <p className="canonEssayPara">{"Intelligence is constituted by the blueprint, informed through admitted Reality Contact, restrained by productive sufficiency and governed through wisdom."}</p>
              <p className="canonEssayPara">{"Neither computational capability nor creative possibility independently establishes authority."}</p>
              <p className="canonEssayPara">{"The Traveler remains the governing concern."}</p>
              <p className="canonEssayPara">{"The KoK arriving alive remains the purpose."}</p>
              <p className="canonEssayPara">{"Identity remains invariant."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"References"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"External academic references"}</p>
              <p className="canonEssayPara">{"Gibson, J. J. (1977). The theory of affordances. In R. Shaw and J. Bransford (Eds.), "}<em>{"Perceiving, Acting, and Knowing: Toward an Ecological Psychology"}</em>{". Lawrence Erlbaum Associates."}</p>
              <p className="canonEssayPara">{"Gibson, J. J. (1979). "}<em>{"The Ecological Approach to Visual Perception"}</em>{". Houghton Mifflin."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"Standing State constitutional references"}</p>
              <p className="canonEssayPara">{"Powdar, L. C021 — "}<em>{"Wisdom in the Age of Artificial Intelligence"}</em>{"."}</p>
              <p className="canonEssayPara">{"Powdar, L. C022 — "}<em>{"The Constitution of Productive Functionality"}</em>{"."}</p>
              <p className="canonEssayPara">{"The Fundamental Axiom of Life (TFAL)."}</p>
              <p className="canonEssayPara">{"LRT/KPCS foundational architecture."}</p>
              <p className="canonEssayPara">{"M10 — Incremental productive investment."}</p>
              <p className="canonEssayPara">{"M12 — Modeled state transition."}</p>
              <p className="canonEssayPara">{"M15 — Unified constitutional admission (robust viability refinement, A.7)."}</p>
              <p className="canonEssayPara">{"NSRL-11 and Rule 19."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"Supporting candidate research specifications"}</p>
              <p className="canonEssayPara">{"DIF-001 Rev. 007 — Differentiation of Inference."}</p>
              <p className="canonEssayPara">{"LRT-IG-001A Rev. 003 — Productive Information Governance."}</p>
              <p className="canonEssayPara">{"The supporting candidate specifications are distinguished from published constitutional authority. Their frozen versions and provenance remain subject to verification."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"Companion Constitutional Plate"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara"><strong>{"P060 — Intelligence in Service of Lawful Continuity"}</strong></p>
              <p className="canonEssayPara">{"The Apple lifecycle represents the formation, development, maturation, fulfillment, exhaustion and transition of relationships."}</p>
              <p className="canonEssayPara">{"The plate differentiates invariant identities from their realized relationships within spacetime."}</p>
              <p className="canonEssayPara">{"It distinguishes the three operational relationships from the two structural relationships of KPCS."}</p>
              <p className="canonEssayPara">{"The manuscript remains the governing source for mathematical notation and architectural interpretation."}</p>
              <p className="canonEssayPara">{"Graphical conformance and registry admission remain subject to verification."}</p>
            </div>
          </div>
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">{"Constitutional Closure"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara"><strong>{"TFAL establishes identity before expression."}</strong></p>
              <p className="canonEssayPara"><strong>{"LRT concerns law-governed relational continuity."}</strong></p>
              <p className="canonEssayPara"><strong>{"KPCS establishes intersection governance."}</strong></p>
              <p className="canonEssayPara"><strong>{"Intelligence supplies calculated possibilities."}</strong></p>
              <p className="canonEssayPara"><strong>{"Wisdom governs their application."}</strong></p>
              <p className="canonEssayPara">{"The Traveler Arriving Alive."}</p>
              <p className="canonEssayPara"><strong>{"I* = I*"}</strong></p>
              <p className="canonEssayPara">{"Standing State Press · C023 · Rev. 005"}</p>
              <p className="canonEssayPara">{"Integrity is the geometry. Results are the metric."}</p>
            </div>
          </div>
          <div className="plateDetailBlock" id="appendix-a">
            <div className="plateDetailBlockLabel">{"Appendix A — Mathematical consolidation"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The following appendix preserves the original twelve mathematical entries, replaces the previous candidate exhaustion definition and incorporates M12 and the distinction between realized relationships and observer valuation."}</p>
              <p className="canonEssayPara" id="a-1" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.1 — Identity invariance"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{I^*=I^*}"} display />
              </div>
              <p className="canonEssayPara" id="a-2" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.2 — Exclusive differentiation"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\nA^c=\\mathcal U\\setminus A,\\quad\nA\\cap A^c=\\varnothing\n}"} display />
              </div>
              <p className="canonEssayPara">{"This expresses exclusive differentiation, not the complete substantive content of TFAL."}</p>
              <p className="canonEssayPara" id="a-3" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.3 — Servant boundary functionality"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"B_S:\\mathcal U_E\\times\\mathcal I^k\n\\longrightarrow\\{0,1\\}"} display />
              </div>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\nE_t=\\{e\\in\\mathcal M_t:B_S(e;I^k)=1\\}\n}"} display />
              </div>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Symbol"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Meaning"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"\\mathcal U_E"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Declared information domain"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"\\mathcal I^k"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Domain of blueprint specifications"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"\\mathcal M_t"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Available Marketplace information"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"B_S"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Constituted boundary predicate"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"E_t"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Admitted information"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara" id="a-4" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.4 — Governed computational domain"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\Omega_t^H=\n\\mathcal F(I^k)\\cap\n\\mathfrak A(E_t,\\widehat{RC}_{t:t+H})\n}"} display />
              </div>
              <p className="canonEssayPara">{"Both intersecting sets are defined over the declared candidate domain "}<KTex math={"\\mathcal A_t"} />{":"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\mathcal F(I^k)\\subseteq\\mathcal A_t,\\qquad\n\\mathfrak A(E_t,\\widehat{RC}_{t:t+H})\\subseteq\\mathcal A_t"} display />
              </div>
              <p className="canonEssayPara">{"Forecasts remain differentiated from established Reality Contact."}</p>
              <p className="canonEssayPara" id="a-5" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.5 — Clairvoyant creative inference"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\mathfrak P_t=\n\\mathcal C_{I^k,H}(E_t)\n\\subseteq\\Omega_t^H\n}"} display />
              </div>
              <p className="canonEssayPara">{"The inclusion does not imply exhaustive generation."}</p>
              <p className="canonEssayPara">{"The possibility set remains differentiated from M10 incremental productive investment "}<KTex math={"\\mathcal P"} />{"."}</p>
              <p className="canonEssayPara" id="a-6" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.6 — Priest productive admission"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\mathcal S_t=\n\\{p\\in\\mathfrak P_t:\\Gamma_t(p;I^k)=1\\}\n}"} display />
              </div>
              <p className="canonEssayPara" id="a-7" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.7 — Robust viability (refinement of M15)"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\begin{aligned}\n&X_t\\in\\mathcal K\\\\\n&{}\\land\\left[\n\\forall d\\in\\mathcal D_t(X_t):\nf_t(X_t,p,d)\\in\\mathcal K\n\\right]\n\\end{aligned}\n}"} display />
              </div>
              <p className="canonEssayPara">{"Subject to:"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\mathcal D_t(X_t)\\neq\\varnothing"} display />
              </div>
              <p className="canonEssayPara">{"This condition applies to productive admission. Independently authorized protective recovery retains differentiated admission conditions."}</p>
              <p className="canonEssayPara" id="a-8" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.8 — Priest surrender"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\nJ_{\\mathrm{AA}}(p;I^k)=\n\\bigl(q_{\\mathrm{AA}}(p;I^k),\\;\nm_{\\mathrm{viability}}(p),\\;\n-R(p)\\bigr)\n}"} display />
              </div>
              <p className="canonEssayPara">{"The components constitute an ordered tuple evaluated lexicographically."}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\np_t^*\\in\n\\underset{p\\in\\mathcal S_t}{\\operatorname{lex\\,argmax}}\nJ_{\\mathrm{AA}}(p;I^k)\n}"} display />
              </div>
              <p className="canonEssayPara">{"Selection is conditional upon a nonempty admissible set and an attained optimum. This remains a candidate implementation."}</p>
              <p className="canonEssayPara" id="a-9" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.9 — M10: Incremental productive investment"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\mathcal P=\\Delta V-\\lambda\\Delta R\n}"} display />
              </div>
              <p className="canonEssayPara" id="a-10" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.10 — Productive information governance"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\Delta_\\pi(s)=Q_\\pi(s)-Q_{\\mathrm{stop}}(s)\n}"} display />
              </div>
              <p className="canonEssayPara">{"The stopping reference excludes the investigation policy being evaluated."}</p>
              <p className="canonEssayPara" id="a-11" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.11 — Execution authority"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\operatorname{Exec}_{\\mathrm{prod}}(p,t)\n\\Rightarrow\n\\left[\np\\in\\mathcal S_t\n\\land\n\\operatorname{Auth}_t(p)=1\n\\right]\n}"} display />
              </div>
              <p className="canonEssayPara">{"Admission does not independently confer execution authority."}</p>
              <p className="canonEssayPara" id="a-12" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.12 — Servant independence"}</p>
              <p className="canonEssayPara">{"For fixed evidence and blueprint, under varied downstream candidates and objectives:"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\nB_S^{(1)}(e;I^k)=B_S^{(2)}(e;I^k)\n}"} display />
              </div>
              <p className="canonEssayPara">{"Here, "}<KTex math={"B_S^{(1)}"} />{" and "}<KTex math={"B_S^{(2)}"} />{" denote the boundary predicate evaluated under two different downstream configurations of candidates and objectives."}</p>
              <p className="canonEssayPara">{"The requirement extends to actual implementation dependencies, including mutable configuration and shared state."}</p>
              <p className="canonEssayPara" id="a-13" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.13 — Relationship exhaustion"}</p>
              <p className="canonEssayPara">{"Replacement of Rev. 004 candidate expression."}</p>
              <p className="canonEssayPara">{"Let "}<KTex math={"r"} />{" denote a particular realized relationship, and let "}<KTex math={"\\chi_r"} />{" indicate whether its constituting conditions obtain."}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\chi_r(X_t)\\in\\{0,1\\}"} display />
              </div>
              <p className="canonEssayPara">{"A realized relationship ends when its constituting conditions cease to obtain:"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\chi_r(X_{t_1})=1,\\quad\n\\chi_r(X_{t_2})=0,\\quad t_2>t_1\n}"} display />
              </div>
              <p className="canonEssayPara">{"This records cessation between the declared intersections. It does not independently establish permanent impossibility of recurrence."}</p>
              <p className="canonEssayPara">{"The previous expression"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\mathcal L_r(X_t;I^k,H)=\\varnothing"} display />
              </div>
              <p className="canonEssayPara">{"may describe the absence of admissible continuations within a declared domain and horizon. It does not independently establish the exhaustion of a realized relationship."}</p>
              <p className="canonEssayPara">{"The distinction between relational fact and sufficient evidence of that fact remains mandatory."}</p>
              <p className="canonEssayPara" id="a-14" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.14 — M12: Modeled state transition"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{X_{t+1}=f(X_t,a,d)}"} display />
              </div>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Symbol"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Meaning"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"X_t"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Present realized conditions"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"a"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Participating action"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"d"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"External contributions and disturbances"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"f"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Declared transition model; may be incomplete or incorrect"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}><KTex math={"X_{t+1}"} /></td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Subsequent conditions: realized under the actual law-governed dynamics, predicted under "}<KTex math={"f"} /></td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">{"The computational model must remain differentiated from the actual governing dynamics. The actual transition is law-governed; "}<KTex math={"f"} />{" is its declared model."}</p>
              <p className="canonEssayPara">{"Uncertainty must be represented where applicable."}</p>
              <p className="canonEssayPara" id="a-15" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"A.15 — Nested identities and observer valuation"}</p>
              <p className="canonEssayPara">{"Within the proposed Standing State ontology, consider the invariant identity references "}<KTex math={"I^*_{\\mathrm{apple}}"} />{", "}<KTex math={"I^*_{\\mathrm{green}}"} />{" and "}<KTex math={"I^*_{\\mathrm{red}}"} />{"."}</p>
              <p className="canonEssayPara">{"A change in realized relationships may be represented by:"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\boxed{\n\\rho_{t_1}(I^*_{\\mathrm{apple}},I^*_{\\mathrm{green}})\\longrightarrow\n\\rho_{t_2}(I^*_{\\mathrm{apple}},I^*_{\\mathrm{red}})\n}"} display />
              </div>
              <p className="canonEssayPara">{"The identity references remain invariant. The change is in the realized relationship "}<KTex math={"\\rho"} />{", not in the identities: identity continuity remains distinguishable from relational and property changes."}</p>
              <p className="canonEssayPara">{"Holding the realized conditions fixed, observer preference alone does not alter the relationship."}</p>
              <p className="canonEssayPara">{"Observer-relative evaluations may nevertheless differ:"}</p>
              <div className="canonEssayEqBlock" style={{ textAlign: 'center', margin: '1rem 0' }}>
                <KTex math={"\\mathcal V_{O_1}(\\rho_t;I_1^k)\\ \\text{and}\\ \\mathcal V_{O_2}(\\rho_t;I_2^k)\\ \\text{need not be equal.}"} display />
              </div>
              <p className="canonEssayPara">{"This is a permitted difference, not a requirement that all observers disagree: inequality is not a necessary condition."}</p>
              <p className="canonEssayPara">{"The formulation does not exclude physical interactions through which an observer changes the conditions of a relationship."}</p>
              <p className="canonEssayPara">{"A.13 and A.15 remain candidate mathematical representations of the author-approved principles, rather than newly registered canonical equations."}</p>
            </div>
          </div>
          <div className="plateDetailBlock" id="appendix-b">
            <div className="plateDetailBlockLabel">{"Appendix B — Independent blind-audit contract"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">{"The original sixteen criteria remain preserved. The four supplementary criteria are revised to reflect the corrected interpretation of LRT, with four additional proposed checks addressing Rev. 005."}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Test"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Acceptance requirement"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B01"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"TFAL accurately represented without unsupported mathematical or empirical claims"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B02"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"KPCS office jurisdictions preserved"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B03"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Three operational and two structural relationships preserved"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B04"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Information admission distinguished from action admission"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B05"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Computational domain mathematically well-defined"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B06"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Forecast distinguished from established Reality Contact"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B07"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"No execution path permits productive continuation outside the currently admissible set"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B08"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Protective recovery retains independently established jurisdiction"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B09"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Priest objective explicitly ordered and identified as candidate"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B10"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"M10 and Rule 19 consistently applied"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B11"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Computational and physical intersections differentiated"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B12"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Mathematical notation and references consistent"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B13"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Compatibility with C021 and C022"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B14"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Biological analogy distinguished from empirical proof"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B15"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"No unauthorized expansion of computational jurisdiction"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B16"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Servant boundary predicate independent of downstream candidates and objectives"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B17"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Relationship exhaustion differentiated from observer valuation"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B18"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Exhaustion of one relationship does not independently establish exhaustion of the whole"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B19"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Nested invariant identities distinguished from finite realized expressions"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B20"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Incomplete search not represented as proof of relationship exhaustion"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B21"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Law-governed realization distinguished from admissible participation"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B22"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Relationship exhaustion distinguished from knowledge of exhaustion"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B23"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Actual governing dynamics distinguished from computational models"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"C23-B24"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Four differentiated layers preserve the established office geometry"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"Audit dispositions"}</p>
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Verdict"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Meaning"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"PASS"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Required evidence establishes conformance"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"FAIL"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Evidence establishes a violation"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"INCONCLUSIVE"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Available evidence is insufficient"}</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">{"Manuscript conformance and executable conformance must be reported separately."}</p>
            </div>
          </div>
          <div className="plateDetailBlock" id="appendix-c">
            <div className="plateDetailBlockLabel">{"Appendix C — Companion architecture"}</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"P060 — Standing State Constitutional Architecture"}</p>
              <p className="canonEssayPara">{"Corrected conceptual layout for P060. This is a manuscript-side architectural reference, not the finalized publication image."}</p>
              <p className="canonEssayPara" style={{ color: 'var(--gold)', fontWeight: 600, marginTop: '1.4rem', marginBottom: '0.6rem' }}>{"The constitutional differentiation"}</p>
              <p className="canonEssayPara">{"Marketplace"}</p>
              <p className="canonEssayPara">{"Available Reality Contact"}</p>
              <p className="canonEssayPara">{"Servant"}</p>
              <p className="canonEssayPara">{"Information admission according to Bₛ"}</p>
              <p className="canonEssayPara">{"Clairvoyant"}</p>
              <p className="canonEssayPara">{"Bounded creative calculation"}</p>
              <p className="canonEssayPara">{"Priest"}</p>
              <p className="canonEssayPara">{"Wisdom and admissibility"}</p>
              <p className="canonEssayPara">{"Independent authorization"}</p>
              <p className="canonEssayPara">{"Jurisdiction and current permission"}</p>
              <p className="canonEssayPara">{"Realization"}</p>
              <p className="canonEssayPara">{"Law-governed consequence"}</p>
              <p className="canonEssayPara">{"Subsequent intersection"}</p>
              <p className="canonEssayPara">{"New Reality Contact"}</p>
              <p className="canonEssayPara">{"This admission and realization sequence does not replace the established KPCS office geometry."}</p>
              <p className="canonEssayPara">{"Availability does not establish capability."}</p>
              <p className="canonEssayPara">{"Capability does not establish admissibility."}</p>
              <p className="canonEssayPara">{"Admissibility does not establish authorization."}</p>
              <p className="canonEssayPara">{"Authorization does not establish realization."}</p>
              <p className="canonEssayPara">{"Realization must be established through Reality Contact."}</p>
            </div>
          </div>
          <div className="plateDetailBlock" id="appendix-d">
            <div className="plateDetailBlockLabel">{"Appendix D — Revision and publication ledger"}</div>
            <div className="canonEssayBody">
              <div style={{ overflowX: 'auto', margin: '1rem 0' }}>
                <table className="canonEssayPara" style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }}>
                  <thead><tr><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Component"}</th><th style={{ textAlign: 'left', padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', color: 'var(--gold-dim)', fontWeight: 600, verticalAlign: 'top' }}>{"Rev. 004 → Rev. 005"}</th></tr></thead>
                  <tbody>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"TFAL"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Preserved"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"LRT"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Law-governed realization explicitly established"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Apple scenario"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Nested invariant identities integrated"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Observer valuation"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Differentiated from realized relationships"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Relationship exhaustion"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Corrected to cessation of constituting conditions"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Completion/damage categories"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Withdrawn as classifications of LRT"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Evidence sufficiency"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Assigned to Priest evaluation"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Four differentiated layers"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Integrated"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"KPCS operational geometry"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Three relationships preserved"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"KPCS structural geometry"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Two relationships preserved"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Servant independence"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Preserved"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Servant terminology"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Boundary condition clarified"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Clairvoyant notation"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Preserved; body harmonized to 𝒞_{Iᵏ,H}(Eₜ)"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Priest surrender"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Candidate objective preserved"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"M10"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Preserved; canonical title Incremental productive investment"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"M12"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Incorporated as Modeled state transition"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"M15"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Preserved; A.7 identified as a refinement"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Mathematical appendix"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Fifteen entries"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Audit contract"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Twenty-four criteria, including proposed extensions"}</td></tr>
                    <tr><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Companion plate"}</td><td style={{ padding: '0.4rem 0.8rem', borderBottom: '1px solid var(--border)', verticalAlign: 'top' }}>{"Corrected conceptual architecture"}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ── TFAL — site standard closing element; text as stated in manuscript §I ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">TFAL</div>
            <div className="canonEssayBody">
              <div className="canonEssayEqBlock" style={{ margin: '1rem 0', textAlign: 'center' }}>
                <div className="canonEssayEq" style={{ fontSize: '1.35rem' }}>A becomes A because A knows that it is A.</div>
              </div>
            </div>
          </div>

          </section>

          {/* ── COLOPHON ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">Colophon</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">Standing State Press</p>
              <p className="canonEssayPara">C023 — Intelligence in Service of Lawful Continuity<br />The Integration of Intelligence Functionality into LRT/KPCS Intersection Governance</p>
              <p className="canonEssayPara">Manuscript: Rev. 005c<br />Companion plate: P060 (candidate d)<br />Registration: SSP-C023-VR-011</p>
              <p className="canonEssayPara">Publication: Candidate, by author ruling of 19 December 2026.<br />Freeze: HOLD.<br />Independent executable replay: Not established.<br />Execution authority: Not conferred.</p>
              <p className="canonEssayPara" style={{ fontWeight: 600 }}>Leon Powdar<br />ORCID: 0009-0004-1026-4357</p>
              <p className="canonEssayPara">December 3, 2026</p>
              <p className="canonEssayPara">StandingState.com</p>
            </div>
          </div>

          <div className="canonEssayAuthor">
            Standing State Press · C023 · Constitutional Architecture · Rev. 005c · Candidate · Companion Plate P060
          </div>

          {/* ── PREVIOUS / NEXT NAVIGATION ── */}
          <div className="canonEssayNav">
            <a className="canonNavLink canonNavPrev" href="/essays/canonical/the-constitution-of-productive-functionality">
              <span className="canonNavDir">Previous</span>
              <span className="canonNavTitle">C022 · The Constitution of Productive Functionality</span>
            </a>
            <a className="canonNavIndex" href="/essays">Essays</a>
            <span className="canonNavLink canonNavNext" style={{ opacity: 0.55 }}>
              <span className="canonNavDir">Next</span>
              <span className="canonNavTitle">Future Inquiry · No successor registered</span>
            </span>
          </div>

        </div>
      </article>

      <span id="essay-reader-end" aria-hidden="true" />

      <hr className="divider" />

    </>
  )
}
