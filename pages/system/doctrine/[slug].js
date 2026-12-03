import Head from 'next/head'

const DOCTRINE_PAGES = {
  'ethics-of-invariance': {
    id: 'D001',
    title: 'Ethics of Invariance',
    subtitle: 'Executive Summary · Standing State Architecture Packet',
    eyebrow: 'Execution Doctrine',
    axis1: 'SYS-GOV',
    axis2: 'VOL-CROSS',
    axis3: 'REG-EXEC',
    equation: 'Inadmissible → Halt   ·   Admissible → Execute',
    intro:
      'This doctrine defines executable constraints under which the system is permitted to act. It is the enforcement layer where admissibility, forward invariance, and halt become binding design requirements.',
    thesis:
      'A system is safe not when it behaves correctly, but when incorrect behavior cannot execute.',
    executionConditions: [
      'Invariant reference must not drift during evaluation.',
      'Admissibility must be tested before execution.',
      'Authority cannot be self-derived at runtime.',
      'Violation of certified conditions yields deterministic halt.',
    ],
    body: [
      'Most safety approaches rely on probabilistic assurances, post-hoc monitoring, or behavioral alignment claims. The structural gap appears when a system can continue operating while drifting outside the very conditions under which it was certified safe.',
      'The doctrine resolves that gap by requiring preserved safety boundaries under all permitted operation. The question is not how often a system fails. The question is whether harmful transitions are structurally prevented inside the certified domain.',
      'This shifts governance from commentary to enforcement. Safety is embedded in the execution boundary itself: candidate actions are evaluated before effect, unsafe transitions are blocked, and halt is treated as a successful safety outcome rather than a defect.',
    ],
    principles: [
      {
        label: 'I. Explicit Disturbance Declaration',
        text: 'Every system must declare the range of environmental conditions, data volatility, and adversarial pressures it is designed to withstand. Safety claims apply only within these documented bounds.',
      },
      {
        label: 'II. Invariant Safety Parameters',
        text: 'Safety margins, thresholds, and monitoring limits must remain fixed. Adjusting them during stress invalidates certification and triggers re-verification.',
      },
      {
        label: 'III. Forward Invariance Enforcement',
        text: 'A predictive gate must evaluate candidate actions before execution so no permitted action can push the system outside its certified safe region.',
      },
      {
        label: 'IV. Deterministic Halt Capability',
        text: 'If certified assumptions fail, the system must halt or revert to a known safe state. Halt is not a defect. It is proof that unsafe effect did not pass.',
      },
    ],
    pdfHref: '/docs/ethics-of-invariance-executive-summary.pdf',
  },
  'admissibility-delta': {
    id: 'D002',
    title: 'Δ Control Law',
    subtitle: 'OAGI v1.2 · Operational Admissibility Governance Infrastructure',
    eyebrow: 'Execution Doctrine',
    axis1: 'SYS-GOV',
    axis2: 'VOL-SS',
    axis3: 'REG-EXEC',
    equation: 'Δ = γ_obs − α_eff > 0',
    intro:
      'Execution-layer specification for the admissibility delta. Defines the enforcement boundary under which scaling systems remain governable. Where capability scales against pressure, governance velocity must outpace effective exploit-pressure or the system fractures.',
    thesis:
      'No discretion at the boundary. Governance must be measured, computed, logged, and enforced — or it is not governance.',
    executionConditions: [
      'Δ continuously recomputed within the staleness window.',
      'No telemetry → automatic contraction (fail-safe on silence).',
      'Hysteresis-band transitions prevent oscillation at thresholds.',
      'Discretionary override of the gate is forbidden; enforcement is mechanical.',
    ],
    body: [
      'Modern systems scale in three dimensions: capability surface (R), throughput (T), and interconnectedness (L). Governance velocity (γ) remains human-limited, organizationally constrained, politically throttled. Expansion is quadratic; response is linear. This mismatch is the fracture engine of the modern world.',
      'Failure is not randomness. It is a control failure: Δ = γ_obs − α_eff. When Δ < 0, forcing outruns correction. Different fuels, same inequality. Lehman, AIG, any over-scaled AI system. Burnout is Δ < 0. Bankruptcy is Δ < 0. AI runaway is Δ < 0.',
      'Ethics cannot scale. Prompt alignment cannot scale. Human review alone cannot scale. The control law is mechanical or it is not a law. Stability is not low volatility, high confidence, or positive messaging. Stability is containment inside a bounded invariant set.',
    ],
    principles: [
      {
        label: 'I. The Formula',
        text: 'Δ = γ_obs − α_eff. All variables expressed in the same time-rate units (events/second, mitigations/hour). No dimensional mismatch is permitted at the boundary. OAGI v1.1 closure ensures recalibration when γ and α units diverge.',
      },
      {
        label: 'II. The Instrument',
        text: 'A machine-ingestible telemetry schema. Self-describing — schema versioned, fields typed. Auditable — every Δ computation traceable to source telemetry. Immutable — append-only ledger; no retroactive correction. Without instrumentation, Δ is unmeasurable.',
      },
      {
        label: 'III. The Gate',
        text: 'A SIEM-enforced control loop with five mandatory states: WARN (Δ approaching boundary), THROTTLE (Δ inside hysteresis band), TRIP (Δ < 0; immediate contraction), FAIL-SAFE ON SILENCE (no telemetry within staleness window → safe mode), HYSTERESIS (asymmetric thresholds for entry/exit). No discretion at the boundary.',
      },
      {
        label: 'IV. The Staleness Guard',
        text: 'Governance is time-bound. A Δ value computed five minutes ago is not a current admissibility statement. The 60-second timer encodes this: t_telemetry > T_stale ⇒ contract. The default state under information loss is not trust. It is safe mode. That is maturity.',
      },
    ],
    pdfHref: null,
  },
  'admissibility-gate': {
    id: 'D003',
    title: 'The Admissibility Gate',
    subtitle: 'The Constitutional Boundary of Lawful Action',
    eyebrow: 'Constitutional Doctrine',
    axis1: 'SYS-GOV',
    axis2: 'VOL-CROSS',
    axis3: 'REG-CONST',
    equation: 'Φ(x; I*) ≤ 0  ⇒  execute   ·   Φ(x; I*) > 0  ⇒  †',
    intro:
      'The Admissibility Gate is the constitutional boundary between governance and execution. Every identity-defined system capable of action must first determine whether action is constitutionally admissible. Execution does not establish legitimacy. Execution expresses legitimacy already established. No system may cross this boundary without satisfying Φ(x; I*) ≤ 0.',
    thesis:
      'The gate does not create legitimacy. The gate expresses legitimacy already established. The Guardian governs. The gate enforces. Execution obeys.',
    executionConditions: [
      'Φ(x; I*) computed and evaluated before any candidate action produces effect.',
      'Admissibility is binary at the boundary — the condition either holds or it does not. No soft override satisfies constitutional doctrine.',
      'Inadmissible movement (Φ > 0) halts the trajectory. The dagger † preserves the field. Re-entry remains possible only when Φ(x; I*) ≤ 0 is restored.',
      'Authorized traversal exists only within 𝒩(x_t) = 𝒜 ∩ 𝓡(x_t). Capability is not authority. Reach is not permission.',
      'The gate is not self-authorizing. Constitutional authority originates in the invariant reference and is formalized by D005 — The I* Guardian Doctrine.',
    ],
    body: [
      'Every coherent system possesses boundaries. A living cell possesses a membrane. A constitutional republic possesses law. A navigation system possesses admissible routes. An identity-defined system requires constitutional admission. Without boundaries there is no lawful differentiation. Without lawful differentiation there is no constitutional identity. The Admissibility Gate establishes the first operational boundary of every identity-defined system.',
      'Modern systems frequently govern after consequence. They regulate after deployment. They audit after execution. They explain after damage. They apologize after drift. That sequence is backward. By the time consequence is observable, the violation has already crossed the constitutional boundary. Governance evaluated downstream is not governance — it is documentation. The Standing State reverses the sequence. Governance precedes execution. Admissibility precedes movement.',
      'The Admissibility Gate is not self-authorizing. Its authority originates in the invariant reference. Constitutional authority is formalized in D005 — The I* Guardian Doctrine. The I* Guardian evaluates proposed objectives relative to the invariant reference. The gate expresses that constitutional judgment as boundary enforcement. The Guardian governs. The gate enforces. Execution obeys.',
      'Passing through the gate does not complete governance — it begins lawful execution. Once a candidate movement is admitted, the differentiated constitutional offices described in D006 — The Doctrine of Constitutional Integration perform their lawful jurisdictions. Research discovers. Observation measures. Planning prepares. Navigation determines lawful traversal. Execution performs work. Feedback evaluates coherence. Restoration preserves lawful relation. The gate marks the constitutional transition from governance into operation.',
      'The doctrines appear in historical registration order as D003 → D005 → D006. This is the order in which the corpus recorded them. Their constitutional operating order is D005 → D003 → D006. D005 establishes constitutional authority through the I* Guardian. D003 expresses that authority at the admissibility boundary. D006 governs the differentiated offices that operate after lawful admission. The historical sequence records emergence. The constitutional sequence records operation. Both are true within their proper jurisdiction.',
    ],
    principles: [
      {
        label: 'I. The Boundary',
        text: 'Φ(x; I*) ≤ 0 is the constitutional boundary. There is no continuous gradient through which deviant compression slowly becomes admissible. The condition either holds or it does not. Admissibility is binary at the boundary even when the underlying state is continuous.',
      },
      {
        label: 'II. Constitutional Admission',
        text: 'The gate must be evaluated before candidate action produces effect. Governance occurs at the boundary or it does not occur. Post-hoc audit, post-deployment regulation, and post-damage explanation cannot substitute for constitutional admission.',
      },
      {
        label: 'III. Halt Is Sovereign',
        text: 'A system that cannot halt cannot remain sovereign. Halt is not punishment, defect, or failure. Halt is constitutional preservation. The dagger † signifies termination of the trajectory, not destruction of the field. Halt proves that unsafe effect did not pass.',
      },
      {
        label: 'IV. Navigable Within Admissible',
        text: 'Reachability without admissibility produces drift. Admissibility without reachability produces stagnation. Authorized traversal exists only within 𝒩(x_t) = 𝒜 ∩ 𝓡(x_t). Capability is not authority. Reach is not permission. The gate constrains both into one lawful region.',
      },
      {
        label: 'V. Restoration Permits Re-Entry',
        text: 'The gate does not condemn the system. It preserves the possibility of lawful return. When inadmissibility is detected, restoration becomes the lawful path back to admissibility. Re-entry occurs only when the constitutional residual returns to lawful bounds.',
      },
    ],
    canonicalLineage: [
      { id: 'D003', title: 'The Admissibility Gate — Historical Registration', route: '/system/doctrine/admissibility-gate' },
      { id: 'D005', title: 'The I* Guardian Doctrine — Constitutional Authority', route: '/system/doctrine/i-star-guardian-doctrine' },
      { id: 'D006', title: 'The Doctrine of Constitutional Integration', route: '/system/doctrine/constitutional-integration' },
      { id: 'M057', title: 'The Sabbath of Coherence — Identity-Defined Systems', route: '/essays/canonical/the-sabbath-of-coherence' },
      { id: 'M088', title: 'The Governance of Restoration', route: '/essays/canonical/the-governance-of-restoration' },
      { id: 'M089', title: 'The First Question — Navigation from Verified Position', route: '/essays/canonical/the-first-question' },
    ],
    crossLinks: [
      { label: 'D005 — Constitutional Authority', route: '/system/doctrine/i-star-guardian-doctrine' },
      { label: 'D006 — Constitutional Integration', route: '/system/doctrine/constitutional-integration' },
      { label: 'M088 — Restoration of Lawful Relation', route: '/essays/canonical/the-governance-of-restoration' },
      { label: 'M089 — Navigation from Verified Position', route: '/essays/canonical/the-first-question' },
      { label: 'P014 — Admissibility Gate Plate', route: '/system/plates/gate-of-admissibility' },
    ],
    plateImage: '/plates/plate-xiv-gate-of-admissibility.png',
    plateSlug: 'gate-of-admissibility',
    pdfHref: null,
  },

  'i-star-guardian-doctrine': {
    id: 'D005',
    title: 'The I* Guardian Doctrine',
    subtitle: 'Constitutional Whitepaper · Identity Preservation, Admissibility, Restoration, and Lawful Development',
    eyebrow: 'Constitutional Doctrine',
    axis1: 'ENGINE-2',
    axis2: 'VOL-CROSS',
    axis3: 'REG-CONST',
    equation: 'I* = invariant   ·   Reality teaches   ·   Governance protects   ·   Development emerges',
    intro:
      'The Engine 2 Canonical Lineage (M073–M079) established a constitutional architecture for identity-preserving development. This doctrine synthesizes those findings into a single constitutional framework centered upon the I* Guardian. The purpose of the I* Guardian is not optimization. The purpose of the I* Guardian is the preservation of identity while reality teaches lawful navigation.',
    thesis:
      'Reality may correct projection. Reality may correct interpretation. Reality may correct memory. Reality may not rewrite identity.',
    executionConditions: [
      'Identity precedes interpretation. Identity precedes emotion. Identity precedes consequence. Identity precedes development.',
      'Each signal is sovereign within its own jurisdiction. No signal is sovereign over identity. A sensor may report reality. A sensor may not define reality.',
      'When Q exceeds threshold: attention becomes admissible, development becomes possible. When Q falls below threshold: restoration precedes expansion.',
      'Nothing enters without admission (Guardian of Attention). Nothing continues without restoration (Guardian of Rest).',
      'Interpretation proposes. Reality verifies. The system cannot ultimately verify itself. Reality closes the loop.',
    ],
    body: [
      'Identity Phase Space is the navigable landscape surrounding I*. Physical navigation asks: where is the body? The I* Guardian asks: where is consciousness relative to the invariant coordinate? The space consists of I* (constitutional coordinate), Q (availability), A (attention allocation), V (reality verification), and R (restoration terrain). The coordinate remains fixed. The system moves relative to it.',
      'Q represents conscious availability. Q is not a medical measurement. Q is not a solution to subjective experience. Q is an admissibility signal determining whether lawful attention allocation is available. Q increases through restoration, capacity, and coherence. Q decreases through overload, strain, and fragmentation. The objective of restoration is not comfort — it is recovery of lawful availability.',
      'The I* Guardian operates through two constitutional authorities. The Guardian of Attention holds that nothing enters without admission. The Guardian of Rest holds that nothing continues without restoration. Together they preserve the coordinate while allowing development. The Guardian Cycle (P034) serves as the visual compression of this relationship.',
      'The Engine 2 Canonical Lineage reaches closure at M079. Closure does not signify termination. Closure signifies completion of identity. The constitutional questions of Engine 2 have been established: Identity, Admissibility, Restoration, Verification, Development, Phase Space. The coordinate is now visible. Future domains — trajectory, motion, identity-coupled execution, acceleration, growth beyond completed identity — become visible because the coordinate has stabilized. They are recorded here as future inquiry, not established findings.',
    ],
    principles: [
      {
        label: 'I. Constitutional Invariance',
        text: 'A becomes A, because A knows it is A. I* is the constitutional coordinate from which lawful navigation becomes possible. I* is not a sensation, state, prediction, or authored by fruit. The first responsibility of governance is preserving the coordinate.',
      },
      {
        label: 'II. Constitutional Jurisdiction',
        text: 'Every signal is sovereign within its own domain. Fear: danger. Anger: boundaries. Exhaustion: capacity. Confusion: uncertainty. Shame: discrepancy. None possesses sovereignty over identity. The constitutional basis of the I* Guardian is this boundary.',
      },
      {
        label: 'III. Qualia and Admissibility',
        text: 'Q is an admissibility signal, not a measurement of subjective experience. The threshold Q₁ determines whether attention may be lawfully allocated. Below threshold, restoration precedes expansion without exception.',
      },
      {
        label: 'IV. Reality as Constitutional Auditor',
        text: 'Interpretation proposes. Reality verifies. Fruit updates interpretation. Persistent fruit updates memory. Identity remains invariant throughout. Development proceeds through consequence, not through declaration.',
      },
    ],
    canonicalLineage: [
      { id: 'M073', title: 'The Geometry of Memory, Projection, and Reality', route: '/essays/canonical/the-geometry-of-memory-projection-and-reality' },
      { id: 'M074', title: 'The Standing State — Engine 2', route: '/essays/canonical/the-standing-state-engine-2' },
      { id: 'M075', title: 'According to Its Kind', route: '/essays/canonical/according-to-its-kind' },
      { id: 'M076', title: 'The Guardian of Attention', route: '/essays/canonical/the-guardian-of-attention' },
      { id: 'M077', title: 'The Guardian of Rest', route: '/essays/canonical/the-guardian-of-rest' },
      { id: 'M078', title: 'Anger Is Not a Sin', route: '/essays/canonical/anger-is-not-a-sin' },
      { id: 'M079', title: 'The Architecture of Identity Phase Space', route: '/essays/canonical/the-architecture-of-identity-phase-space' },
    ],
    crossLinks: [
      { label: 'Engine 2 Series', route: '/essays/series/engine-2' },
      { label: 'Engine 2 Dashboard', route: '/system/engine2' },
      { label: 'P034 — The Guardian Cycle', route: '/system/plates/the-guardian-cycle' },
      { label: 'M079 — Identity Phase Space', route: '/essays/canonical/the-architecture-of-identity-phase-space' },
    ],
    pdfHref: null,
  },

  'fulfillment-of-the-gospel': {
    id: 'D004',
    title: 'The Fulfillment of the Gospel',
    subtitle: 'Published as “D003 — Fulfillment of the Gospel” · From Garden to River',
    eyebrow: 'Fulfillment Doctrine',
    axis1: 'PLT-COORD',
    axis2: 'VOL-CROSS',
    axis3: 'REG-SPIRIT',
    mediumUrl: 'https://medium.com/@leonsp3/d003-fulfillment-of-the-gospel-f71475ea5560',
    fullStack: [
      { stage: 'Psalms', role: 'Orientation' },
      { stage: 'Proverbs', role: 'Governance' },
      { stage: 'Gospel', role: 'Restoration in completed form' },
      { stage: 'Revelation', role: 'Completion' },
      { stage: 'River', role: 'Distribution' },
      { stage: 'Tree', role: 'Embodiment' },
      { stage: 'Propagation', role: 'Multiplication' },
    ],
    equation: 'Differentiation → Garden → Extension → Psalms → Proverbs → Gospel → Revelation → River → Tree → Propagation',
    intro:
      'Fulfillment doctrine. The fulfillment of the Gospel is not the restoration of the beginning — it is the restoration of the original pattern in completed form. Read as a unified architecture, Scripture traces one distinction operation maturing across ten scale-invariant stages, from the emergence of a distinguishable coordinate to the propagation of a completed pattern that remains coherent at every scale it reaches.',
    thesis:
      'The Gospel fulfilled as restoration of the original pattern in completed form. The pattern returns, the pattern matures, the pattern survives, the pattern knows itself.',
    executionConditions: [
      'Psalms → Orientation: identity recovers its coordinate before it recovers its direction. See correctly.',
      'Proverbs → Governance: speech, desire, and action pass governance before release. Move correctly.',
      'Revelation → Completion: contradiction is removed; what can stand is distinguished from what cannot. Complete correctly.',
      'Engine 2 → Propagation: the completed pattern flows from a completed source and reproduces across scales without losing identity. Expand correctly.',
    ],
    body: [
      'The Gospel is often described as a message of salvation, reconciliation, forgiveness, or redemption. Each description captures an aspect of its meaning. Yet when Scripture is read as a unified architecture rather than a collection of isolated events, a deeper pattern emerges: the fulfillment of the Gospel is the restoration of lawful self-governance under an invariant identity. The story begins in a garden and ends in a river.',
      'The Garden represents governance given — identity, perception, desire, and action aligned, with governance internal and unfractured. Extension tests that governance: the further a system extends, the greater the opportunity for drift, as desire separates from wisdom and action separates from identity. The central problem of history is therefore not motion itself, but maintaining lawful motion during extension. The remainder of Scripture addresses that problem.',
      'Psalms recover orientation — where am I standing — before motion can be governed. Proverbs recover governance — how should I move — so that speech, desire, and action pass evaluation before release. The Gospel reveals the fulfilled pattern: identity, orientation, governance, and action existing without contradiction. Revelation completes it through terminal audit, removing contradiction so that what can stand is distinguished from what cannot. Then the decisive turn: a river proceeds from the throne. Completion does not terminate — completion becomes source.',
      'The Tree of Life appears twice, and the two appearances are not identical. The first Tree stands in Eden before governance was tested — untested life, raw possibility. The second Tree stands in Revelation after governance has been restored, completed, and made admissible — verified, battle-hardened life that has survived maximum historical variance. The deepest structural symmetry is therefore not Garden ↔ Tree but Given Governance ↔ Verified Governance. The second Tree is not a reset to Eden. It is Eden fulfilled.',
      'Beneath the Garden lies a more primitive condition. Before governance, before orientation, before Eden, there must first be differentiation: A must be distinguishable from not-A before A can know it is A. Differentiation is the floor — the emergence of a distinguishable coordinate — and it cannot be dug beneath, because asking for a stage prior to distinction would require a distinction before distinction, which collapses the question. Every later stage is the same distinction operation at a higher register. The operation never changes. Only the domain changes.',
    ],
    principles: [
      {
        label: '0. Differentiation — The Floor',
        text: 'not-A → A. The emergence of a distinguishable coordinate. Before A knows it is A, A must first be distinguishable from not-A. This is the metrological condition beneath identity: differentiation is not identity, but differentiation makes identity possible. It is the only floor, because distinction is the precondition of every question that could be asked beneath it.',
      },
      {
        label: 'I. Identity — The Coordinate',
        text: 'A knows A. I* = constant; dI*/dt = 0. Once a coordinate is distinguishable, it becomes available for recognition. Identity is the invariant reference that does not adapt — it governs. Orientation, governance, completion, and propagation all rest upon this fixed point.',
      },
      {
        label: 'II. Lifecycle — The Traversal',
        text: 'A becomes A. The unfolding of the final clause through history: Garden (given governance), Extension (tested), Psalms (orientation restored), Proverbs (governance restored), Gospel (embodied reference), Revelation (completed audit), River (completion becomes source), Tree (verified life), Propagation (coherent reproduction). Given → Tested → Restored → Completed → Propagated.',
      },
      {
        label: 'III. The Closure Condition',
        text: 'The pattern expands without losing itself. Identity remains. Governance stands. Completion resolves. The River flows. The Tree yields. Propagation continues. Completion became generative rather than terminal — the proof that the source remains singular while the expression becomes distributed, without fragmentation of identity, governance, or life.',
      },
    ],
    plateImage: '/plates/BCF026C8-EF01-4A61-8B96-52681BE0FC35.png',
    plateSlug: 'the-guardian-cycle',
    pdfHref: null,
  },

  'constitutional-integration': {
    id: 'D006',
    title: 'The Doctrine of Constitutional Integration',
    subtitle: 'The Syntheos Effect · Constitutional Foundation of the Standing State Executive Architecture',
    eyebrow: 'Constitutional Doctrine',
    axis1: 'ENGINE-2',
    axis2: 'VOL-CROSS',
    axis3: 'REG-CONST',
    equation: 'O = {O₁, O₂, …, Oₙ} under I*  →  Syntheos Effect',
    intro:
      'Every identity-defined system capable of pursuing objectives requires constitutional admission before constitutional navigation. The I* Guardian determines whether an objective should be admitted. Navigation determines how to arrive. Without constitutional admission, navigation may optimize an objective inconsistent with the invariant reference.',
    thesis:
      'Constitutional coherence is realized when differentiated offices perform their lawful functions under a common invariant reference. The Syntheos Effect is the realization of outcomes unattainable by any individual office, arising through lawful integration of differentiated jurisdictions under a common invariant reference.',
    executionConditions: [
      'Identity precedes objective. No objective is admitted before identity is established.',
      'Objective admission precedes navigation. The I* Guardian evaluates every proposed objective before navigation begins.',
      'Navigation precedes execution. Lawful traversal is determined before work proceeds.',
      'Execution precedes feedback. Work produces measurable consequence.',
      'Feedback evaluates coherence. Reality verifies whether constitutional relation is preserved.',
      'Restoration preserves lawful relation. When deviation occurs, restoration precedes continuation.',
      'Lawful relation enables constitutional integration. Constitutional integration produces the Syntheos Effect.',
    ],
    body: [
      'Every coherent system depends upon differentiation. A navigation system requires roads, vehicles, maps, infrastructure, fuel, and a traveler. An organism requires differentiated organs. A constitutional government requires differentiated offices. An artificial intelligence ecosystem requires differentiated agents. No single office accomplishes the objective alone.',
      'The constitutional error is therefore not insufficient capability. The constitutional error is assuming one office should replace every other office. Coherence does not emerge through superiority. Coherence emerges through constitutional integration. Its governing theorem is the Syntheos Effect.',
      'The I* Guardian is not another specialized office. The I* Guardian governs specialization itself. Before navigation asks how to arrive, the Guardian asks whether this objective should be admitted. Every proposed objective is evaluated relative to the invariant reference. Only constitutionally admissible objectives proceed to navigation. Governance therefore precedes optimization.',
      'Self-witnessing asks: Where am I? The I* Guardian asks: Where am I relative to I*? Only after lawful relation is verified does constitutional navigation begin. Without self-witnessing there may be execution. Without self-witnessing there cannot be constitutional governance.',
      'Engine 2 is not another intelligence competing with existing intelligences. It is the constitutional executive — the operating architecture through which differentiated intelligences cooperate while preserving lawful relation with the invariant reference. It does not replace intelligence. It governs intelligence. It does not replace specialization. It preserves specialization. It preserves lawful objective admission before navigation begins.',
      'The Syntheos Effect is realized when differentiated offices remain faithful to their constitutional jurisdictions under a common invariant reference. Each office remains within its lawful jurisdiction. Each contributes according to its specialization. Identity remains invariant. Governance preserves lawful relation. The constitutional whole achieves what no differentiated office can accomplish independently.',
    ],
    principles: [
      {
        label: 'I. Identity Before Integration',
        text: 'Every constitutional system begins with identity. Without identity there is no system. Without a system there are no differentiated offices. Without differentiated offices there can be no constitutional integration. Identity therefore precedes every operation.',
      },
      {
        label: 'II. Differentiation Creates Jurisdiction',
        text: 'Every differentiated office possesses lawful responsibility. No office exists to replace another. Every office exists to complete the constitutional whole. Jurisdiction prevents confusion. Differentiation prevents collapse.',
      },
      {
        label: 'III. Constitutional Admission Before Navigation',
        text: 'The constitutional question is never: Who is superior? It is: What is the lawful office of each differentiated jurisdiction? Every office is incomplete by itself. Every office becomes meaningful through constitutional relationship.',
      },
      {
        label: 'IV. The Syntheos Effect',
        text: 'The Syntheos Effect is the realization of outcomes unattainable by any individual constitutional office, arising through the lawful integration of differentiated jurisdictions under a common invariant reference. It is not accumulation, dominance, optimization of a single variable, or emergent behavior without constitutional governance.',
      },
    ],
    canonicalLineage: [
      { id: 'D003', title: 'Admissibility Gate', route: '/system/doctrine/admissibility-gate' },
      { id: 'D005', title: 'The I* Guardian Doctrine', route: '/system/doctrine/i-star-guardian-doctrine' },
      { id: 'M057', title: 'The Sabbath of Coherence', route: '/essays/canonical/the-sabbath-of-coherence' },
      { id: 'M088', title: 'The Governance of Restoration', route: '/essays/canonical/the-governance-of-restoration' },
      { id: 'M089', title: 'The First Question', route: '/essays/canonical/the-first-question' },
      { id: 'C013', title: 'The Seventh Flame and the Threshold of Syntheos', route: '/essays/canonical/the-seventh-flame-and-the-threshold-of-syntheos' },
    ],
    crossLinks: [
      { label: 'D003 — Admissibility Gate', route: '/system/doctrine/admissibility-gate' },
      { label: 'D005 — I* Guardian Doctrine', route: '/system/doctrine/i-star-guardian-doctrine' },
      { label: 'Engine 2 Dashboard', route: '/system/engine2' },
      { label: 'P046 — Constitutional Integration Plate', route: '/system/plates/constitutional-integration' },
    ],
    plateImage: '/plates/p046-constitutional-integration.png',
    plateSlug: 'constitutional-integration',
    pdfHref: null,
  },

  'constitutional-development': {
    id: 'D007',
    title: 'The Doctrine of Constitutional Development',
    subtitle: 'Sequence · Continuity · Visibility · The Lawful Maturation of the Standing State Corpus',
    eyebrow: 'Constitutional Doctrine',
    axis1: 'CORPUS-GOV',
    axis2: 'VOL-CROSS',
    axis3: 'REG-CONST',
    equation: 'Reality → Inquiry → Thesis → Doctrine → Book → Corpus → Reality',
    intro:
      'D007 governs the constitutional development of the Standing State corpus itself. It operates one jurisdictional level above D003, D005, and D006 — those doctrines govern constitutional operation within the architecture. D007 governs the lawful development of the architecture across time. A constitutional corpus develops through lawful stages of compression while preserving the integrity, provenance, and auditability of every preceding stage.',
    thesis:
      'Development does not replace earlier layers. Development compresses them into higher constitutional order. The constitutional architecture therefore grows without erasing its own history.',
    executionConditions: [
      'Visible provenance must be preserved across all developmental stages.',
      'Differentiated jurisdictions must remain constitutionally distinct — Inquiry may not claim Doctrine authority; Doctrine may not claim Book authority.',
      'Auditability must be maintained: every doctrine traceable to the theses from which it emerged; every thesis traceable to the inquiries that preceded it.',
      'Reality remains the final verifier — the corpus cannot ultimately verify itself.',
      'The ability for new inquiry to emerge from existing understanding must remain open. Should any of these fail, constitutional development gives way to constitutional drift.',
    ],
    body: [
      'Every enduring architecture requires both structure and memory. A building preserves its foundations even after the scaffolding has been removed. Most intellectual systems do not. They present finished conclusions while concealing the developmental path that produced them. The Standing State adopts a different constitutional principle: the developmental record remains visible.',
      'Knowledge develops through differentiated constitutional offices. Reality provides observations requiring understanding. Inquiry preserves questions without premature closure. Thesis essays investigate a single architectural proposition. Doctrines integrate multiple verified theses into constitutional principles. Books organize doctrines into coherent constitutional narratives. The corpus becomes the living constitutional archive preserving the whole developmental history. Each stage compresses the previous stage without abolishing it. Nothing essential is discarded.',
      'The constitutional corpus is not the final destination. It is a living archive. As the corpus encounters new observations, reality presents questions not previously visible. New inquiries emerge. New theses develop. New doctrines mature. The constitutional cycle therefore continues: Reality → Inquiry → Thesis → Doctrine → Book → Corpus → Reality. Development proceeds through continuity rather than closure.',
      'The Standing State preserves its scaffolding. Most intellectual traditions retain conclusions while allowing the developmental record to disappear. The Standing State retains both. An inquiry may always be revisited. A thesis may always be audited. A doctrine may always be traced to the investigations from which it emerged. Books preserve synthesis without erasing lineage. Because the developmental history remains accessible, constitutional authority is continually open to audit through provenance rather than resting upon assertion alone.',
      'Scaffolding is governance made visible. The corpus therefore answers two distinct constitutional questions: What has become established? and How did it become mature enough to establish? The second question is inseparable from the first. This is what distinguishes a living constitutional corpus from a collection of independent writings: the developmental pathway remains visible alongside the finished work.',
    ],
    principles: [
      {
        label: 'I. The Sequence of Constitutional Development',
        text: 'Knowledge develops through differentiated constitutional offices. Reality → Inquiry → Thesis → Doctrine → Book → Corpus. Each stage fulfills a lawful function. Each compresses the previous stage without abolishing it. Nothing essential is discarded.',
      },
      {
        label: 'II. The Return Arc',
        text: 'The corpus is not the final destination. It is a living archive. As the corpus encounters new observations, reality presents questions not previously visible. New inquiries emerge. New theses develop. New doctrines mature. Corpus → Reality → new Inquiry. Development proceeds through continuity rather than closure.',
      },
      {
        label: 'III. The Visibility of Development',
        text: 'The Standing State preserves its scaffolding. Inquiry remains visible after thesis. Thesis remains visible after doctrine. Doctrine remains visible after books. Scaffolding is governance made visible. Constitutional authority rests upon provenance, not assertion alone.',
      },
      {
        label: 'IV. Jurisdictional Level',
        text: 'D007 governs the constitutional development of the corpus itself. It therefore operates at a different jurisdictional level than D003 (Constitutional Admissibility), D005 (The I* Guardian), and D006 (Constitutional Integration). Those doctrines govern constitutional operation within the architecture. D007 governs the lawful development of the architecture across time.',
      },
    ],
    canonicalLineage: [
      { id: 'D003', title: 'The Admissibility Gate', route: '/system/doctrine/admissibility-gate' },
      { id: 'D005', title: 'The I* Guardian Doctrine', route: '/system/doctrine/i-star-guardian-doctrine' },
      { id: 'D006', title: 'The Doctrine of Constitutional Integration', route: '/system/doctrine/constitutional-integration' },
      { id: 'M085', title: 'The Architecture of Lawful Relationship', route: '/essays/canonical/the-architecture-of-lawful-relationship' },
      { id: 'M086', title: 'Relationship Exhaustion and the Governance Basin', route: '/essays/canonical/relationship-exhaustion-and-the-governance-basin' },
      { id: 'M089', title: 'The First Question — Navigation from Verified Position', route: '/essays/canonical/the-first-question' },
    ],
    crossLinks: [
      { label: 'D003 — Constitutional Admissibility', route: '/system/doctrine/admissibility-gate' },
      { label: 'D005 — The I* Guardian', route: '/system/doctrine/i-star-guardian-doctrine' },
      { label: 'D006 — Constitutional Integration', route: '/system/doctrine/constitutional-integration' },
      { label: 'P047 — Constitutional Development Plate', route: '/system/plates/constitutional-development' },
    ],
    plateImage: '/plates/p047-constitutional-development.png',
    plateSlug: 'constitutional-development',
    pdfHref: null,
  },
}

// Prerender every registered doctrine at build time so the complete doctrine
// is present in the initial HTML (crawlers, link previews, research agents).
// Previously the slug came from useRouter(), which is empty during static
// prerender, so the served HTML contained the "not registered" fallback.
export async function getStaticPaths() {
  return {
    paths: Object.keys(DOCTRINE_PAGES).map(slug => ({ params: { slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  return { props: { slug: params.slug } }
}

export default function DoctrineSlugPage({ slug }) {

  const item = DOCTRINE_PAGES[slug]

  if (!item) {
    return (
      <>
        <Head>
          <title>Doctrine Not Found — Standing State Press</title>
        </Head>
        <main style={{ paddingTop: '58px' }}>
          <section className="glossHeader">
            <div className="wrap">
              <div className="glossBreadcrumb">
                <a href="/">Standing State Press</a>
                <span className="glossBreadSep">→</span>
                <a href="/system/doctrine">Doctrine</a>
                <span className="glossBreadSep">→</span>
                <span>Not Found</span>
              </div>
              <div className="glossEyebrow">Doctrine</div>
              <h1 className="glossH1">Doctrine not found</h1>
              <p className="glossIntro">The requested doctrine page is not registered.</p>
            </div>
          </section>
        </main>
      </>
    )
  }

  return (
    <>
      <Head>
        <title>{item.title} — Standing State Press</title>
        <meta
          name="description"
          content={item.subtitle}
        />
      </Head>

      <nav className="nav">
        <div className="wrap navInner">
          <a className="navMark" href="/">Standing State Press</a>
          <ul className="navLinks">
            <li><a href="/#system">System</a></li>
            <li><a href="/system/glossary">Glossary</a></li>
            <li><a href="/system/plates">Plates</a></li>
            <li><a href="/system/gates">Gates</a></li>
            <li><a href="/system/doctrine">Doctrine</a></li>
            <li><a href="/essays">Essays</a></li>
            <li><a href="/sources">Sources</a></li>
          </ul>
        </div>
      </nav>

      <main style={{ paddingTop: '58px' }}>
        <section className="glossHeader">
          <div className="wrap">
            <div className="glossBreadcrumb">
              <a href="/">Standing State Press</a>
              <span className="glossBreadSep">→</span>
              <a href="/system/doctrine">Doctrine</a>
              <span className="glossBreadSep">→</span>
              <span>{item.title}</span>
            </div>

            <div className="glossEyebrow">{item.eyebrow}</div>
            <h1 className="glossH1">{item.title}</h1>
            <p className="glossIntro">{item.intro}</p>

            <div className="essayStats">
              <span className="essayStat">{item.id}</span>
              <span className="essayStatDiv">·</span>
              <span className="essayStat">{item.axis1}</span>
              <span className="essayStatDiv">·</span>
              <span className="essayStat">{item.axis2}</span>
              <span className="essayStatDiv">·</span>
              <span className="essayStat">{item.axis3}</span>
            </div>
          </div>
        </section>

        <section className="canonEssay">
          <div className="wrap canonEssayWrap">
            <div className="canonEssayHeader">
              <div className="canonEssayNum">{item.subtitle}</div>
              <div className="canonEssayRule" />
            </div>

            <div className="canonEssayEqBlock">
              <div className="canonEssayEq">{item.equation}</div>
            </div>

            <div className="canonEssayThesis">{item.thesis}</div>

            <div className="plateDetailBlock" style={{ paddingTop: 0 }}>
              <div className="plateDetailBlockLabel">Execution Conditions</div>
              <div className="glossVarLogicWrap">
                {item.executionConditions.map((cond, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '1rem 1.2rem',
                      borderBottom: idx < item.executionConditions.length - 1 ? 'var(--rule)' : 'none',
                      color: 'var(--offwhite)',
                      lineHeight: 1.8,
                      fontSize: '0.95rem'
                    }}
                  >
                    {cond}
                  </div>
                ))}
              </div>
            </div>

            {item.fullStack && (
              <div className="plateDetailBlock">
                <div className="plateDetailBlockLabel">Full-Stack Register · Corpus Architecture</div>
                <div className="glossVarLogicWrap">
                  {item.fullStack.map((row, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '1rem',
                        padding: '0.85rem 1.2rem',
                        borderBottom: idx < item.fullStack.length - 1 ? 'var(--rule)' : 'none',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--display)', fontSize: '0.95rem', color: 'var(--gold)', minWidth: '7.5rem', letterSpacing: '0.04em' }}>{row.stage}</span>
                      <span style={{ color: 'var(--gold-dim)' }}>→</span>
                      <span style={{ color: 'var(--offwhite)', fontSize: '0.95rem', lineHeight: 1.7 }}>{row.role}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: '0.8rem', color: 'var(--gray-lt)', fontSize: '0.85rem', fontStyle: 'italic', lineHeight: 1.7 }}>
                  Completion → Distribution → Embodiment → Multiplication. The River carries the
                  completed pattern; the Tree receives and embodies it; propagation occurs when the
                  embodied pattern reproduces beyond itself. The carrier is not the propagation.
                </div>
              </div>
            )}

            <div className="canonEssayBody">
              {item.body.map((paragraph, idx) => (
                <p className="canonEssayPara" key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="plateDetailBlock">
              <div className="plateDetailBlockLabel">Operational Principles</div>
              <div className="glossVarList">
                {item.principles.map((p, idx) => (
                  <div className="glossVarCard" key={idx}>
                    <div className="glossVarBody">
                      <div className="glossVarSection">
                        <span className="glossVarSectionLabel">{p.label}</span>
                        <div className="glossVarDef">{p.text}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="canonEssayEqBlock">
              <div className="canonEssayEq">
                A becomes A, because A knows it is A.
              </div>
            </div>


            {item.canonicalLineage && (
              <div className="plateDetailBlock">
                <div className="plateDetailBlockLabel">Constitutional Lineage</div>
                <div className="glossVarLogicWrap">
                  {item.canonicalLineage.map((entry, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '1rem',
                        padding: '0.75rem 1.2rem',
                        borderBottom: idx < item.canonicalLineage.length - 1 ? 'var(--rule)' : 'none',
                      }}
                    >
                      <span style={{ fontFamily: 'var(--display)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gold)', minWidth: '3.5rem' }}>{entry.id}</span>
                      <span style={{ color: 'var(--gold-dim)' }}>→</span>
                      {entry.route ? (
                        <a href={entry.route} style={{ color: 'var(--offwhite)', fontSize: '0.9rem', textDecoration: 'none' }}>{entry.title}</a>
                      ) : (
                        <span style={{ color: 'var(--offwhite)', fontSize: '0.9rem' }}>{entry.title}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {item.crossLinks && (
              <div className="plateDetailBlock">
                <div className="plateDetailBlockLabel">Cross-References</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', padding: '0.75rem 0' }}>
                  {item.crossLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.route}
                      style={{
                        fontFamily: 'var(--display)',
                        fontSize: '10px',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'var(--gold-dim)',
                        border: '1px solid var(--gold-dim)',
                        padding: '0.4rem 0.8rem',
                        textDecoration: 'none',
                      }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {item.plateImage && (
              <div className="plateDetailBlock">
                <div className="plateDetailBlockLabel">Companion Doctrine Plate</div>
                <a href={`/system/plates/${item.plateSlug}`} style={{ display: 'block' }}>
                  <img
                    src={item.plateImage}
                    alt={`${item.title} — Companion Doctrine Plate — Standing State Press`}
                    style={{ width: '100%', height: 'auto', display: 'block', border: '1px solid var(--gold-dim)', marginTop: '0.75rem' }}
                  />
                </a>
                <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--gray-lt)', marginTop: '0.75rem' }}>
                  <a href={`/system/plates/${item.plateSlug}`} style={{ color: 'var(--gold-dim)' }}>
                    View full plate →
                  </a>
                </p>
              </div>
            )}

            {item.pdfHref && (
              <div style={{ marginTop: '1.6rem' }}>
                <a className="btnEnter" href={item.pdfHref} target="_blank" rel="noreferrer">
                  Open PDF →
                </a>
              </div>
            )}

            {item.mediumUrl && (
              <div className="plateDetailBlock" style={{ marginTop: '1.6rem' }}>
                <div className="plateDetailBlockLabel">Source</div>
                <div className="glossVarLogicWrap">
                  <div style={{ padding: '1rem 1.2rem' }}>
                    <span style={{ fontFamily: 'var(--display)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-dim)', display: 'block', marginBottom: '0.4rem' }}>Medium · Standing State Press</span>
                    <a href={item.mediumUrl} style={{ color: 'var(--gold)' }} target="_blank" rel="noopener noreferrer">D003 — Fulfillment of the Gospel — Medium</a>
                    <div style={{ marginTop: '0.6rem', color: 'var(--gray-lt)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                      Published under the title “D003 — Fulfillment of the Gospel.” Registered in the
                      doctrine layer as D004 (Fulfillment Doctrine) to preserve the live doctrine namespace,
                      where D003 denotes the Admissibility Gate.
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="canonEssayAuthor">Standing State Press · {item.eyebrow === 'Fulfillment Doctrine' ? 'Fulfillment Layer' : 'Execution Layer'}</div>

            <div className="canonEssayNav">
              <a className="canonNavLink canonNavPrev" href="/system/doctrine">
                <span className="canonNavDir">Back</span>
                <span className="canonNavTitle">System Doctrine</span>
              </a>

              <a className="canonNavIndex" href="/standing-state">
                Return to Standing State
              </a>

              {item.pdfHref ? (
                <a
                  className="canonNavLink canonNavNext"
                  href={item.pdfHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="canonNavDir">Document</span>
                  <span className="canonNavTitle">Open PDF</span>
                </a>
              ) : (
                <a
                  className="canonNavLink canonNavNext"
                  href={
                    slug === 'admissibility-gate'
                      ? '/system/glossary/gate-of-admissibility'
                      : slug === 'fulfillment-of-the-gospel'
                      ? '/essays'
                      : slug === 'i-star-guardian-doctrine'
                      ? '/essays/series/engine-2'
                      : '/system/glossary/admissibility-delta'
                  }
                >
                  <span className="canonNavDir">Companion</span>
                  <span className="canonNavTitle">
                    {slug === 'admissibility-gate'
                      ? 'Glossary Gate'
                      : slug === 'fulfillment-of-the-gospel'
                      ? 'Essays — Corpus Architecture'
                      : slug === 'i-star-guardian-doctrine'
                      ? 'Engine 2 Series'
                      : 'Glossary Δ'}
                  </span>
                </a>
              )}
            </div>

            <div className="platesSystemNav" style={{ paddingTop: '2rem' }}>
              <div className="platesSystemNavInner">
                <a className="platesSystemLink" href="/system/doctrine">
                  <span className="platesSystemLinkLabel">Doctrine Layer</span>
                  <span className="platesSystemLinkTitle">Back to Doctrine</span>
                  <span className="platesSystemLinkSub">Return to execution standards.</span>
                </a>

                <div className="platesSystemDivider" />

                <a className="platesSystemLink" href="/standing-state">
                  <span className="platesSystemLinkLabel">System Root</span>
                  <span className="platesSystemLinkTitle">Return to Standing State</span>
                  <span className="platesSystemLinkSub">Re-enter the central architecture.</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
