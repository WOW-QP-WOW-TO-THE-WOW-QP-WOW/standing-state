# Standing State Press — Registrations

This directory holds **research and verification registrations** for the Standing State corpus. It was established by author ruling on 5 December 2026 (SSP-C023-VR-011 Architectural Ruling and Registration Authorization, Rulings 1–2).

## Purpose

A registration records the lawful entry of research and verification evidence into the corpus. It states:
- what was examined;
- what was found;
- which evidence supports the findings, identified by SHA-256;
- what remains unresolved.

**Registration ≠ Verification ≠ Publication.** A registration is not evidence of scientific confirmation. It confers no publication authority, freeze, or execution authority.

## Standing within the repository

- **Not published on the website.** The directory sits outside `pages/` and `public/`. It creates no route, appears in no publication index, and is read by no build step.
- **Separate from the existing registries.** It does not replace or duplicate:
  - the essay registry (`pages/essays/index.js`);
  - the plate registry (`components/platesData.js`);
  - the Constitutional Doctrine registry (D-series);
  - the Deployment Doctrine registry (DD-series).
- **Registrations reference corpus items; they do not re-designate them.**

## Designation convention

```
SSP-{subject}-VR-{sequence}
```

| Part | Meaning |
|---|---|
| `SSP` | Standing State Press |
| `{subject}` | The registered corpus item's existing designation (for example `C023`) |
| `VR` | Verification Registration |
| `{sequence}` | Three-digit sequence for that subject. It may match the number of the verification report it registers (SSP-C023-VR-011 registers Report 11) |

A designation **does not replace** the subject's own identifier or those of related items (for example C023, P060, DIF-001, LRT-IG-001A). Each registration is one file: `registrations/SSP-{subject}-VR-{sequence}.md`.

## Admission conditions

A registration may be admitted to this directory only when all of the following hold:

1. **Author authorization.** A written authorization names the designation.
2. **Designation availability.** The designation has been checked against the repository at a recorded commit.
3. **Exact identity.** Titles and identifiers match the authoritative sources exactly. Any discrepancy is recorded, not silently corrected.
4. **Evidence fingerprinted.** Every evidence archive is identified by SHA-256, and its integrity figures have been reproduced independently.
5. **Status stated separately.** Verification, freeze, publication and execution-authority status are each stated. Open items stay open.
6. **Scope.** The change set adds registration files only. It modifies no publication file, index, doctrine or build configuration.

Preparing a registration is not admitting it. A registration is admitted only when the author commits it to the repository.

## Evidence preservation and privacy

- **Original evidence archives are held outside this repository** and preserved byte-for-byte. A registration references them by SHA-256 fingerprint.
- **No evidence archive is committed here** unless the author specifically authorizes it after a privacy review. Archives may contain device metadata (EXIF), screenshots, third-party output or local paths.
- Any public derivative of an archive (for example, with metadata stripped) is a **new artifact** with its own fingerprint. The original stays preserved and unaltered.
- The custodian of each external archive is recorded in the registration.

## Authority limitations

A registration:
- does **not** amend the manuscripts, plates, doctrine or protocols it registers;
- does **not** establish freeze, publication, scientific confirmation, executable conformance or execution authority;
- does **not** supersede the governing deployment doctrine. At the time of establishment, `DEPLOYMENT_DOCTRINE 4.md` governs, per `DEPLOYMENT_MANIFEST.md` Appendix B.

## Index

| Designation | Subject | Title | Date |
|---|---|---|---|
| [SSP-C023-VR-011](SSP-C023-VR-011.md) | C023 | C023 — Verification, Traceability and Resolution Record 11 | 2026-12-05 |

Standing State Press · I* = I* · Integrity is the geometry. Results are the metric.
