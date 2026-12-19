/**
 * /system/registrations
 * Registrations — public index of registration summaries.
 *
 * Source of record: registrations/README.md and registrations/*.md
 * (unchanged by this page). Only registration summaries are published here.
 * Evidence archives remain outside the repository and are identified by
 * SHA-256 fingerprint only.
 *
 * Deployment: DD06 (governing file: DEPLOYMENT_DOCTRINE 4.md, per
 * DEPLOYMENT_MANIFEST.md Appendix B). Existing class layer; per-page metadata
 * via next/head with keys matching pages/_app.js (§17).
 */

import Head from 'next/head'

const PAGE_TITLE = 'Registrations — Standing State Press'
const PAGE_DESC =
  'Research and verification registrations of the Standing State corpus. Registration ≠ Verification ≠ Publication.'

const REGISTRATIONS = [
  {
    designation: 'SSP-C023-VR-011',
    subject: 'C023',
    title: 'C023 — Verification, Traceability and Resolution Record 11',
    date: '2026-12-05',
    status: 'Freeze HOLD · Publication CANDIDATE (19 Dec 2026) · Execution authority NOT CONFERRED',
    href: '/system/registrations/ssp-c023-vr-011',
  },
]

export default function RegistrationsIndexPage() {
  return (
    <>
      <Head>
        <title key="title">{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESC} key="description" />
        <link rel="canonical" href="https://standingstate.com/system/registrations" />
        <meta property="og:title" content={PAGE_TITLE} key="og:title" />
        <meta property="og:description" content={PAGE_DESC} key="og:description" />
        <meta name="twitter:title" content={PAGE_TITLE} key="twitter:title" />
        <meta name="twitter:description" content={PAGE_DESC} key="twitter:description" />
      </Head>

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

      <header className="glossHeader">
        <div className="wrap">
          <div className="glossBreadcrumb">
            <a href="/">Standing State Press</a>
            <span className="glossBreadSep">→</span>
            <a href="/system">System</a>
            <span className="glossBreadSep">→</span>
            <span style={{ color: 'var(--gold-dim)' }}>Registrations</span>
          </div>
          <div className="glossEyebrow">Registration Layer</div>
          <h1 className="glossH1">Registrations</h1>
          <p className="glossIntro">
            A registration records the lawful entry of research and verification evidence into the corpus. It states what was examined, what was found, which evidence supports the findings, identified by SHA-256, and what remains unresolved.
          </p>
          <div className="glossMandate">
            Registration ≠ Verification ≠ Publication
          </div>
        </div>
      </header>

      <hr className="divider" />

      <section className="systemLinksSection">
        <div className="wrap">
          <div className="secHead">
            <span className="secLabel">Registered Records</span>
            <div className="secRule" />
          </div>
          <div className="systemLinksGrid">
            {REGISTRATIONS.map((r) => (
              <a key={r.href} href={r.href} className="systemLinkCard">
                <span className="systemLinkLabel">{r.designation} · Subject {r.subject} · {r.date}</span>
                <span className="systemLinkTitle">{r.title} →</span>
                <span className="systemLinkSub">{r.status}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="systemLinksSection">
        <div className="wrap">
          <div className="secHead">
            <span className="secLabel">Standing of a Registration</span>
            <div className="secRule" />
          </div>
          <div className="canonEssayBody">
            <p className="canonEssayPara">
              A registration is not evidence of scientific confirmation. It confers no publication authority, freeze or execution authority.
            </p>
            <p className="canonEssayPara">
              A registration does not amend the manuscripts, plates, doctrine or protocols it registers. Registrations reference corpus items; they do not re-designate them.
            </p>
            <p className="canonEssayPara">
              Original evidence archives are held outside the repository and preserved byte-for-byte. A registration references them by SHA-256 fingerprint. Any public derivative of an archive is a new artifact with its own fingerprint.
            </p>
            <p className="canonEssayPara">
              These pages publish registration summaries only. The verification results they report are source-reported, as recorded in each registration; publishing them is not a new independent audit.
            </p>
          </div>
        </div>
      </section>

      <hr className="divider" />
    </>
  )
}
