# CreatorTrust Shield

**Project status date:** 23 June 2026  
**Document purpose:** Source of truth for the current hackathon prototype after the product pivot to creator internet identity protection.

## Product Overview

CreatorTrust Shield helps content creators protect their internet identity from impersonation, fake sponsorships, unauthorized reuploads, fake announcements, and suspicious AI-generated media.

The product is not a generic "upload a video and detect a deepfake" tool. The core idea is a trusted creator registry:

1. The creator registers their verified profile.
2. Official accounts and approved sponsors are stored.
3. Original content and metadata are registered.
4. The system generates simulated fingerprint and identity-reference records.
5. Public-platform monitoring is simulated with prepared findings.
6. Suspicious content is compared against the registry.
7. A conceptual AI model returns deterministic manipulation signals.
8. The system classifies authenticity and risk.
9. The creator receives an evidence-backed incident report and response workflow.

## Current Workflow

```text
Creator registration
-> trusted creator registry
-> original-content upload and metadata registration
-> simulated identity/content fingerprinting
-> simulated public-platform monitoring
-> suspicious-content discovery
-> registry comparison + conceptual AI analysis
-> authenticity and risk classification
-> incident report and creator identity response
```

## Prototype Positioning

The prototype claims:

> CreatorTrust Shield combines a trusted creator identity registry with simulated AI evidence to determine whether public content is official, unauthorized, suspicious, or likely impersonation.

The prototype does not claim:

> We can perfectly detect every deepfake on the internet.

## Creator Registry

The registry stores:

- Fictional verified creator identity.
- Official social accounts.
- Approved sponsors.
- Original videos, images, and audio.
- User-entered metadata for newly registered content.
- Simulated SHA-256 hashes.
- Simulated video/audio fingerprints.
- Simulated face and voice reference status.

Uploaded content is metadata-only in the prototype. The browser lets the presenter choose a local file, but the backend stores only filename, size, metadata, and deterministic simulated fingerprint values.

## Monitoring Demo

Monitoring is local and deterministic. It represents:

- Similar usernames.
- Fake accounts.
- Unauthorized reuploads.
- Fake sponsorships.
- Fake announcements.
- Suspicious AI-generated media.

No live crawling or platform API integration is implemented.

## Required Scenarios

| Scenario | Classification | Risk |
|---|---|---|
| Official creator video | `AUTHENTIC` | `LOW` |
| Original video posted by an unofficial account | `UNAUTHORIZED_REUPLOAD` | `MEDIUM` |
| Fake sponsorship using cloned face and voice | `LIKELY_DEEPFAKE` | `CRITICAL` |
| Similar username with inconclusive evidence | `SUSPICIOUS` | `MEDIUM` |

## Incident Response

Incident response demonstrates:

- Evidence package generation.
- Platform takedown request preparation.
- Sponsor notification preparation.
- Incident response workflow start.
- Creator advisory preparation.

These buttons visibly update the prototype. They do not send real platform, sponsor, or public messages.

## Out Of Scope

The prototype does not implement:

- Real AI inference.
- Real face embeddings.
- Real voice embeddings.
- Real media fingerprinting.
- Production file storage.
- Live social-media crawling.
- Authentication.
- Supabase or another database.
- Payments.
- Insurance claims.
- Financial-loss assessment.
- Automated takedowns.

## Technology

- Frontend: Next.js App Router, TypeScript, Tailwind CSS, Lucide icons.
- Backend: FastAPI, Python, Pydantic.
- Data: local JSON plus deterministic in-memory demo state.

## Demo Goal

In five minutes, a presenter should be able to show:

1. A verified creator.
2. The trusted registry.
3. Uploading original content metadata.
4. Generated simulated fingerprints.
5. A monitoring scan.
6. Four deterministic findings.
7. Analysis of a suspicious finding.
8. Registry evidence separated from simulated AI evidence.
9. Risk classification.
10. Incident response actions.
11. Resetting the demo.
