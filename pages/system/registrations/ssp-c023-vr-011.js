/**
 * /system/registrations/ssp-c023-vr-011
 * SSP-C023-VR-011 — Registration Summary and Status
 *
 * Source of record: registrations/SSP-C023-VR-011.md (unchanged by this page).
 * Summarized from that file as present at commit
 * fd81c5549b1223fe9b49159f371a59ad0712114d.
 *
 * Publication scope: this page publishes the registration summary only.
 * Not published here: the externally held evidence archive. The C023
 * manuscript and P060 plate are published separately as a candidate by
 * author ruling of 19 December 2026 (recorded below, separately from the
 * 5 December registration, whose statuses are retained as registered).
 * Freeze: HOLD. Execution authority: NOT CONFERRED.
 *
 * Verification results on this page are reproduced as recorded in the
 * registration. They are source-reported. This page is not a new independent
 * audit.
 *
 * Deployment: DD06 (governing file: DEPLOYMENT_DOCTRINE 4.md, per
 * DEPLOYMENT_MANIFEST.md Appendix B). Static page, existing class layer,
 * per-page metadata via next/head with keys matching pages/_app.js (§17).
 * No og:image override: no registered item's image is authorized for
 * publication, so the site default is inherited.
 */

import Head from 'next/head'

const PAGE_TITLE = 'SSP-C023-VR-011 — Registration Summary — Standing State Press'
const PAGE_DESC =
  'Registration summary and recorded status for SSP-C023-VR-011, C023 — Verification, Traceability and Resolution Record 11. Registration ≠ Verification ≠ Publication. C023 published as a candidate by author ruling, 19 December 2026. Freeze: HOLD. Execution authority: NOT CONFERRED.'
const SOCIAL_DESC =
  'Registration summary only. Registration ≠ Verification ≠ Publication. C023 candidate publication: 19 December 2026. Freeze: HOLD. Execution authority: NOT CONFERRED.'

const th = {
  textAlign: 'left',
  padding: '0.4rem 0.8rem',
  borderBottom: '1px solid var(--border)',
  color: 'var(--gold-dim)',
  fontWeight: 600,
  verticalAlign: 'top',
}
const td = {
  padding: '0.4rem 0.8rem',
  borderBottom: '1px solid var(--border)',
  verticalAlign: 'top',
}
const tdKey = { ...td, color: 'var(--gold-dim)', width: '32%' }
const mono = { fontFamily: 'monospace', fontSize: '0.85em', wordBreak: 'break-all' }
const tableStyle = { borderCollapse: 'collapse', width: '100%', fontSize: '0.95em' }
const tableWrap = { overflowX: 'auto', margin: '1rem 0' }
const statusStyle = { fontWeight: 600 }

function KV({ rows }) {
  return (
    <div style={tableWrap}>
      <table className="canonEssayPara" style={tableStyle}>
        <thead>
          <tr>
            <th style={th}>Field</th>
            <th style={th}>Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k}>
              <td style={tdKey}>{k}</td>
              <td style={td}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const RECORD_ROWS = [
  ['Designation', 'SSP-C023-VR-011. First registration under SSP-{subject}-VR-{sequence}'],
  ['Title', 'C023 — Verification, Traceability and Resolution Record 11'],
  ['Publisher', 'Standing State Press'],
  ['Author', 'Leon Powdar'],
  ['ORCID', '0009-0004-1026-4357'],
  ['Registration authorization', '5 December 2026'],
  ['Manuscript', <>C023 Rev. 005c — <em>Intelligence in Service of Lawful Continuity</em> (<a href="/essays/canonical/intelligence-in-service-of-lawful-continuity" style={{ color: 'var(--gold-dim)' }}>candidate publication, 19 Dec 2026</a>)</>],
  ['Plate', <>P060 candidate (d) (<a href="/system/plates/intelligence-in-service-of-lawful-continuity" style={{ color: 'var(--gold-dim)' }}>candidate publication, 19 Dec 2026</a>)</>],
  ['Supporting protocols', <>DIF-001 (<em>Differentiation of Inference</em>); LRT-IG-001A (<em>Productive Information Governance</em>)</>],
  ['Constitutional authority', <>C022 — <em>The Constitution of Productive Functionality</em></>],
  [
    'Repository reference',
    <>
      Archive commit <span style={mono}>a0206e9821454616bc548a1c2a25ac98919cdb2f</span> (accepted 4 Dec 2026). Checked at{' '}
      <span style={mono}>fe2205005d998fd00e5ee92be0da4f685f5cd538</span> (5 Dec 2026), where the only difference is{' '}
      <span style={mono}>pages/system/doctrine/[slug].js</span>, which is unrelated. Live remote verification: <strong>PENDING</strong>
    </>,
  ],
  ['Governing deployment doctrine', <><span style={mono}>DEPLOYMENT_DOCTRINE 4.md</span> (per <span style={mono}>DEPLOYMENT_MANIFEST.md</span> Appendix B)</>],
]

const EVIDENCE_ROWS = [
  ['Archive', <span style={mono}>C023_P060_Verification_Package_11.zip</span>],
  ['SHA-256', <span style={mono}>8a4a196eae00f5844e32a019b90aa029ae414f21f171bf339a4003844243662a</span>],
  ['Size', '37,704,607 bytes; 41 files; 38,109,631 bytes uncompressed'],
  ['Integrity (as recorded)', <><strong>PASS:</strong> 40 declared SHA-256 checks, 40 matching, 0 mismatches. Reproduced independently on 5 Dec 2026</>],
  ['Custody', <>Original preserved unchanged <strong>outside this repository</strong> by the author. It is not uploaded, by author Ruling 5, because of the privacy findings recorded below</>],
]

const STANDING_ROWS = [
  ['C023 Rev. 005c', 'Manuscript conformance APPROVED: audit C23-B01–B24 24/24 (reviewer not blind); mathematical compilation 44/44'],
  ['P060 candidate (d)', 'Graphical conformance APPROVED: 18/18 numbered panels, 2/2 central figures, header and footer. Exactly 3 operational and 2 structural KPCS relationships; no jurisdiction expansion'],
]

const B00_ROWS = [
  ['3', '−2', '−2', '+6'],
  ['2', '−2', '−2', '+6'],
  ['1', '−2', '−2', '−14'],
]

const UNRESOLVED_ROWS = [
  ['LRT-IG-001A Rev. 003 original-source provenance', 'OPEN'],
  ['DIF-001 governing revision (Rev. 007, or explicit authorization of Rev. 004)', 'OPEN'],
  ['Final freeze-manifest disposition', 'PENDING'],
  ['Independent executable replay', 'NOT ESTABLISHED'],
  ['Live remote repository verification', 'PENDING'],
  ['Freeze', 'HOLD'],
  ['Publication', 'HOLD as registered (5 Dec 2026) → CANDIDATE PUBLISHED by author ruling (19 Dec 2026)'],
  ['T1 and T2 dispositions', 'PROPOSED (5 Dec 2026) → ADOPTED by author ruling (19 Dec 2026)'],
  ['Execution authority', 'NOT CONFERRED'],
]

export default function RegistrationSSPC023VR011() {
  return (
    <>
      <Head>
        <title key="title">{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} key="description" />
        <link rel="canonical" href="https://standingstate.com/system/registrations/ssp-c023-vr-011" />
        <meta property="og:title" content={PAGE_TITLE} key="og:title" />
        <meta property="og:description" content={SOCIAL_DESC} key="og:description" />
        <meta name="twitter:title" content={PAGE_TITLE} key="twitter:title" />
        <meta name="twitter:description" content={SOCIAL_DESC} key="twitter:description" />
      </Head>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="wrap navInner">
          <a className="navMark" href="/">Standing State Press</a>
          <ul className="navLinks">
            <li><a href="/system" style={{ color: 'var(--gold)' }}>System</a></li>
            <li><a href="/system/glossary">Glossary</a></li>
            <li><a href="/system/plates">Plates</a></li>
            <li><a href="/system/doctrine">Doctrine</a></li>
            <li><a href="/essays">Essays</a></li>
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
            <a href="/system">System</a>
            <span className="glossBreadSep">→</span>
            <a href="/system/registrations">Registrations</a>
            <span className="glossBreadSep">→</span>
            <span style={{ color: 'var(--gold)' }}>SSP-C023-VR-011</span>
          </div>
          <div className="glossEyebrow">
            Verification Registration · Registration Summary · Subject C023
          </div>
          <h1 className="glossH1" id="essay-title">SSP-C023-VR-011</h1>
          <p className="glossIntro">
            C023 — Verification, Traceability and Resolution Record 11.
          </p>
          <div className="essayStats">
            <span className="essayStat">Freeze · HOLD</span>
            <span className="essayStatDiv">·</span>
            <span className="essayStat">Publication · Candidate (19 Dec 2026)</span>
            <span className="essayStatDiv">·</span>
            <span className="essayStat">Execution authority · NOT CONFERRED</span>
          </div>
          <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--gray-lt)', lineHeight: 1.6 }}>
            Registration ≠ Verification ≠ Publication &nbsp;·&nbsp; Constitutional authority:{' '}
            <a href="/essays/canonical/the-constitution-of-productive-functionality" style={{ color: 'var(--gold-dim)' }}>
              C022 · The Constitution of Productive Functionality
            </a>
          </div>
        </div>
      </header>

      <article className="canonEssay" id="registration-summary">
        <div className="wrap canonEssayWrap">

          <div className="canonEssayHeader">
            <div className="canonEssayNum">SSP-C023-VR-011 · Standing State Press · Verification Registration</div>
            <div className="canonEssayRule" />
          </div>

          <section id="essay-body">

          {/* ── PUBLICATION SCOPE ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">Publication Scope of This Page</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">
                This page publishes the <strong>registration summary only</strong>. It reproduces the record of SSP-C023-VR-011 as registered. It does not amend the registration, and it is not a new independent audit.
              </p>
              <p className="canonEssayPara">
                Findings and verification results below are <strong>source-reported</strong>: they are stated as the registration records them. Their publication here does not re-verify them.
              </p>
              <p className="canonEssayPara">
                Not published here: the evidence archive, which is held outside the repository. The C023 manuscript and the P060 plate are published separately, as a candidate, under the author ruling recorded below. The statuses registered on 5 December 2026 are retained as registered; later changes are dated and attributed to that ruling. <strong>Freeze: HOLD</strong>. <strong>Execution authority: NOT CONFERRED</strong>.
              </p>
              <p className="canonEssayPara" style={{ fontSize: '0.85em', color: 'var(--gray-lt)' }}>
                Source of record: <span style={mono}>registrations/SSP-C023-VR-011.md</span>, summarized as present at commit <span style={mono}>fd81c5549b1223fe9b49159f371a59ad0712114d</span>.
              </p>
            </div>
          </div>

          {/* ── SUBSEQUENT AUTHOR RULING — recorded separately from the registration ── */}
          <div className="plateDetailBlock" id="author-ruling-2026-12-19">
            <div className="plateDetailBlockLabel">Subsequent Author Ruling · 19 December 2026</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">
                Recorded separately. It does not amend the registration file, which is preserved unchanged.
              </p>
              <ol className="canonEssayPara" style={{ paddingLeft: '1.4rem', margin: '0.8rem 0' }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  <strong>Publication: candidate.</strong> C023 Rev. 005c and P060 candidate (d) are published as a candidate constitutional synthesis:{' '}
                  <a href="/essays/canonical/intelligence-in-service-of-lawful-continuity" style={{ color: 'var(--gold-dim)' }}>C023 essay</a> ·{' '}
                  <a href="/system/plates/intelligence-in-service-of-lawful-continuity" style={{ color: 'var(--gold-dim)' }}>P060 plate</a>. The manuscript wording is unchanged.
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <strong>T1 adopted</strong> as set out in section 3.
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <strong>T2 adopted</strong> as set out in section 3, including its qualification.
                </li>
                <li>
                  <strong>Disclosure limited to this registration.</strong> The publication notice reports only what this registration records. Later verification progress requires its own record.
                </li>
              </ol>
              <p className="canonEssayPara">
                Unchanged by the ruling: <strong>Freeze: HOLD</strong>; <strong>Execution authority: NOT CONFERRED</strong>; the open and pending requirements in section 4.
              </p>
            </div>
          </div>

          {/* ── RECORD ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">Registration Record · Provenance</div>
            <div className="canonEssayBody">
              <KV rows={RECORD_ROWS} />
              <p className="canonEssayPara">This designation does not replace C023, P060, DIF-001 or LRT-IG-001A.</p>
            </div>
          </div>

          {/* ── EVIDENCE ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">1. Evidence Fingerprint (held outside the repository)</div>
            <div className="canonEssayBody">
              <KV rows={EVIDENCE_ROWS} />
              <p className="canonEssayPara">
                The archive is identified here by its fingerprint only. It is not published.
              </p>
            </div>
          </div>

          {/* ── STANDING ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">2. Standing of the Registered Items · Source-Reported</div>
            <div className="canonEssayBody">
              <div style={tableWrap}>
                <table className="canonEssayPara" style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={th}>Item</th>
                      <th style={th}>Standing (as recorded)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STANDING_ROWS.map(([k, v]) => (
                      <tr key={k}>
                        <td style={tdKey}>{k}</td>
                        <td style={td}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">
                Conformance approval is not freeze, publication or execution authority. Those statuses are recorded separately in section 4.
              </p>
            </div>
          </div>

          {/* ── DISPOSITIONS ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">3. Proposed Freeze-Manifest Dispositions</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">C023 Rev. 005c is <strong>not amended</strong>.</p>
              <p className="canonEssayPara" style={{ fontSize: '0.9em', color: 'var(--gray-lt)' }}>
                Registered as proposed on 5 December 2026. T1 and T2 were adopted by the author ruling of 19 December 2026 for the candidate publication. The final freeze-manifest disposition remains pending.
              </p>

              <p className="canonEssayPara">
                <strong>T1 — NSRL-11.</strong> C022 §VIII <em>Non-Sacrifice</em> and §IX <em>Productive Investment</em> govern the definition of NSRL-11 <strong>for C023 only</strong>. Other repository uses of NSRL-11 are not replaced, and no supersession is established:
              </p>
              <ul className="canonEssayPara" style={{ paddingLeft: '1.4rem', margin: '0.8rem 0' }}>
                <li style={{ marginBottom: '0.35rem' }}>
                  <a href="/essays/medium/the-mechanical-priority-of-being" style={{ color: 'var(--gold-dim)' }}>M056</a> §V, <em>Non-Sovereign Response Level 11</em>;
                </li>
                <li style={{ marginBottom: '0.35rem' }}>
                  <a href="/system/interpretation" style={{ color: 'var(--gold-dim)' }}>/system/interpretation</a>.
                </li>
              </ul>

              <p className="canonEssayPara"><strong>T2 — Stopping-reference correspondence.</strong></p>
              <ul className="canonEssayPara" style={{ paddingLeft: '1.4rem', margin: '0.8rem 0' }}>
                <li style={{ marginBottom: '0.35rem' }}>Δ<sub>π</sub>(s) ↔ P<sub>π</sub>(s)</li>
                <li style={{ marginBottom: '0.35rem' }}>Q<sub>stop</sub>(s) ≡ B₀(s), subject to the qualification below</li>
                <li style={{ marginBottom: '0.35rem' }}>
                  B₀(s) = max over a ∈ 𝒜₀(s) of Q<sub>a</sub>(s): the best admissible alternative that begins without the discretionary investigation under evaluation
                </li>
              </ul>
              <p className="canonEssayPara">
                Qualification: the reference must account for immediate action, waiting and mandatory protection where applicable. Excluding the tested investigation is not enough by itself.
              </p>

              <p className="canonEssayPara">
                <strong>B00 — Productive information governance.</strong> The arithmetic is verified at separate settings: reward 20, uninformed baseline 10, cost 2 and duration 1 per investigation, zero reward after the deadline.
              </p>
              <div style={tableWrap}>
                <table className="canonEssayPara" style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={th}>Deadline</th>
                      <th style={th}>A only</th>
                      <th style={th}>B only</th>
                      <th style={th}>Sequential A + B</th>
                    </tr>
                  </thead>
                  <tbody>
                    {B00_ROWS.map((r) => (
                      <tr key={r[0]}>
                        {r.map((c, i) => (
                          <td key={i} style={td}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="canonEssayPara">
                The timely (+6) and late (−14) pairs occur at different deadline settings. The historical slider position is <strong>not</strong> established. Independent executable replay has <strong>not</strong> occurred.
              </p>
            </div>
          </div>

          {/* ── UNRESOLVED ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">4. Unresolved Requirements and Recorded Statuses</div>
            <div className="canonEssayBody">
              <div style={tableWrap}>
                <table className="canonEssayPara" style={tableStyle}>
                  <thead>
                    <tr>
                      <th style={th}>Requirement</th>
                      <th style={th}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {UNRESOLVED_ROWS.map(([k, v]) => (
                      <tr key={k}>
                        <td style={td}>{k}</td>
                        <td style={{ ...td, ...statusStyle }}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ── CORRECTIONS AND FINDINGS ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">5. Corrections and Findings Recorded</div>
            <div className="canonEssayBody">
              <ol className="canonEssayPara" style={{ paddingLeft: '1.4rem', margin: '0.8rem 0' }}>
                <li style={{ marginBottom: '0.9rem' }}>
                  <strong>Corrected registration metadata error (title).</strong> The registration authorization named the manuscript &ldquo;C023 — Differentiation of Inference&rdquo;. That title belongs to DIF-001. This record uses the authoritative C023 Rev. 005c title, by author Ruling 4. The manuscript is not modified.
                </li>
                <li style={{ marginBottom: '0.9rem' }}>
                  <strong>Historical doctrine citation corrected.</strong> Earlier C022 and C023 review records cited <span style={mono}>DEPLOYMENT_DOCTRINE 6.md</span> as DD06. That file is superseded for <strong>§17 only</strong> (per-page metadata). <span style={mono}>DEPLOYMENT_DOCTRINE 4.md</span> governs.
                  <ul style={{ paddingLeft: '1.2rem', marginTop: '0.4rem' }}>
                    <li style={{ marginBottom: '0.3rem' }}>Impact checked: the deployed C022 page uses og:*/twitter:* keys matching <span style={mono}>pages/_app.js</span>, which is the governing §17 mechanism, so no defect results.</li>
                    <li>The rendered production head has not been inspected (PENDING).</li>
                  </ul>
                </li>
                <li style={{ marginBottom: '0.9rem' }}>
                  <strong>Earlier report correction.</strong> Verification Report 10 stated that the screenshot EXIF carried no timestamp. It carries capture times (4 Dec 2026, 07:10 and 07:21, UTC−05:00). These are capture times, not message dates, so LRT-IG-001A provenance remains OPEN.
                </li>
                <li style={{ marginBottom: '0.9rem' }}>
                  <strong>Privacy findings (Package 11):</strong>
                  <ul style={{ paddingLeft: '1.2rem', marginTop: '0.4rem' }}>
                    <li style={{ marginBottom: '0.3rem' }}>phone screenshots with EXIF (device build string, unique image IDs, capture times, time-zone offset) and visible status bars;</li>
                    <li style={{ marginBottom: '0.3rem' }}>relayed third-party assistant output, including a ChatGPT-tagged link;</li>
                    <li>local workspace paths in scripts.</li>
                  </ul>
                  <p style={{ marginTop: '0.4rem' }}>
                    No e-mail addresses, phone numbers or GPS data were found. <strong>External custody required:</strong> the archive is not committed publicly. Any public derivative must be a new, separately fingerprinted artifact.
                  </p>
                </li>
                <li>
                  <strong>Historical candidate package (not admitted).</strong> <span style={mono}>SSP-C023-VR-011_GitHub_Upload.zip</span>, generated earlier with ChatGPT and supplied 5 Dec 2026, has SHA-256{' '}
                  <span style={mono}>86d799ed24743642b9c655ad06098a14d44cf59679c175f9ba51db20315ab6da</span> (37,717,989 bytes).
                  <ul style={{ paddingLeft: '1.2rem', marginTop: '0.4rem' }}>
                    <li style={{ marginBottom: '0.3rem' }}>It proposed <span style={mono}>registry/research/SSP-C023-VR-011/</span> and embedded the evidence archive. <strong>That architecture is not admitted.</strong></li>
                    <li style={{ marginBottom: '0.3rem' }}>Its embedded <span style={mono}>C023_P060_Verification_Package_11.zip</span> hashes to <span style={mono}>8a4a196e…3662a</span>, identical to the evidence in section 1.</li>
                    <li>It is preserved as a separate historical candidate, outside the repository.</li>
                  </ul>
                </li>
              </ol>
            </div>
          </div>

          {/* ── GOVERNING STATEMENT ── */}
          <div className="plateDetailBlock">
            <div className="plateDetailBlockLabel">6. Governing Statement</div>
            <div className="canonEssayBody">
              <p className="canonEssayPara">
                Registration records lawful entry into the research corpus. It does not establish scientific confirmation, publication authority, freeze or execution authority.
              </p>
              <div className="canonEssayEqBlock" style={{ margin: '1rem 0', textAlign: 'center' }}>
                <div className="canonEssayEq" style={{ fontSize: '1.2rem' }}>Registration ≠ Verification ≠ Publication</div>
              </div>
            </div>
          </div>

          </section>

          <div className="canonEssayAuthor">
            I* = I* · Integrity is the geometry. Results are the metric. · Standing State Press
          </div>

          {/* ── NAVIGATION ── */}
          <div className="canonEssayNav">
            <a className="canonNavLink canonNavPrev" href="/system/registrations">
              <span className="canonNavDir">Index</span>
              <span className="canonNavTitle">Registrations</span>
            </a>
            <a className="canonNavIndex" href="/system">System</a>
            <a className="canonNavLink canonNavNext" href="/essays/canonical/the-constitution-of-productive-functionality">
              <span className="canonNavDir">Constitutional authority</span>
              <span className="canonNavTitle">C022 · The Constitution of Productive Functionality</span>
            </a>
          </div>

        </div>
      </article>

      <hr className="divider" />
    </>
  )
}
