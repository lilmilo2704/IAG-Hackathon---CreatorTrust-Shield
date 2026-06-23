// =====================================================================
// Deterministic demo data for CreatorTrust Shield.
// Everything here is a prototype value: identifiers are fixed strings,
// monitoring + AI results are simulated. The only value that may be
// computed for real is the SHA-256 (see demo-store).
// =====================================================================

export type Stage =
  | "overview"
  | "register"
  | "fingerprint"
  | "monitor"
  | "review"
  | "report"
  | "complete";

export const STAGE_ORDER: Stage[] = [
  "register",
  "fingerprint",
  "monitor",
  "review",
  "report",
];

export type Classification =
  | "AUTHENTIC"
  | "UNAUTHORIZED_REDISTRIBUTION"
  | "SUSPICIOUS"
  | "LIKELY_DEEPFAKE";

export type Risk = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface RegistrationForm {
  displayName: string;
  contentTitle: string;
  contentType: "Video" | "Image" | "Audio";
  fileName: string;
  originalPlatform: string;
  officialUsername: string;
  publicationDate: string;
  sponsor: string;
  ownershipConfirmed: boolean;
}

export interface FingerprintResult {
  sha256: string;
  videoFingerprint: string;
  audioFingerprint: string;
  faceReference: string;
  voiceReference: string;
  registrationId: string;
  timestamp: string;
  ownershipStatus: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  durationLabel: string;
}

export interface Finding {
  id: string;
  platform: string;
  account: string;
  type: string;
  classification: Classification;
  risk: Risk;
  source: "Official" | "Unofficial";
  videoMatch?: number;
  audioMatch?: number;
  faceMatch?: number;
  voiceMatch?: number;
  deepfakeProbability?: number;
  manipulationProbability?: number;
  sponsorValidation?: string;
  detectedAt: string;
  optional?: boolean;
}

// ----- Prepared "Fill Demo Data" scenario -------------------------------

export const DEMO_FORM: RegistrationForm = {
  displayName: "Le Bong",
  contentTitle: "GlowSkin Summer Campaign",
  contentType: "Video",
  fileName: "glowskin-summer-campaign.mp4",
  originalPlatform: "YouTube",
  officialUsername: "@LeBong",
  publicationDate: "2026-06-12",
  sponsor: "GlowSkin",
  ownershipConfirmed: true,
};

export const EMPTY_FORM: RegistrationForm = {
  displayName: "",
  contentTitle: "",
  contentType: "Video",
  fileName: "",
  originalPlatform: "YouTube",
  officialUsername: "",
  publicationDate: "",
  sponsor: "",
  ownershipConfirmed: false,
};

// Deterministic prototype identifiers (fixed — never random).
export const FIXED_FINGERPRINTS = {
  videoFingerprint: "VF-92AC-71F8-B204",
  audioFingerprint: "AF-441D-09E7-C382",
  faceReference: "FACE-LB-0098",
  voiceReference: "VOICE-LB-0142",
  registrationId: "CTS-REG-2026-0117",
  ownershipStatus: "Confirmed",
  fileType: "video/mp4",
  fileSize: "184.6 MB",
  durationLabel: "00:48",
  // deterministic fallback hash if Web Crypto is unavailable
  fallbackSha256:
    "9f2c4a7b1e8d0c63a5f49b2d7e16c8a30f5b9d4e72a1c6f08b3e5d9a4c7f201e",
};

// Fingerprint generation sequence (deterministic steps).
export const FINGERPRINT_STEPS = [
  "Reading media metadata...",
  "Generating SHA-256 hash...",
  "Extracting visual fingerprint...",
  "Extracting audio fingerprint...",
  "Creating face identity reference...",
  "Creating voice identity reference...",
  "Registering ownership record...",
  "Content successfully protected",
];

// Platforms scanned by the monitoring radar.
export const PLATFORMS = [
  "YouTube",
  "TikTok",
  "Instagram",
  "X",
  "Facebook",
  "Reddit",
  "Public websites",
];

export const MONITOR_STEPS = [
  "Connecting to public sources...",
  "Searching for @LeBong...",
  "Checking username variations...",
  "Comparing video fingerprints...",
  "Comparing audio fingerprints...",
  "Analysing face and voice similarities...",
  "Validating sponsorship information...",
  "Suspicious content detected",
];

// ----- Deterministic findings ------------------------------------------

export const FINDINGS: Finding[] = [
  {
    id: "authentic-original",
    platform: "YouTube",
    account: "@LeBong",
    type: "Original campaign video",
    classification: "AUTHENTIC",
    risk: "LOW",
    source: "Official",
    videoMatch: 100,
    detectedAt: "2026-06-23T09:02:00Z",
  },
  {
    id: "unauthorized-redistribution",
    platform: "Instagram",
    account: "@viralbeautyclips",
    type: "Reuploaded original video",
    classification: "UNAUTHORIZED_REDISTRIBUTION",
    risk: "MEDIUM",
    source: "Unofficial",
    videoMatch: 92,
    manipulationProbability: 7,
    detectedAt: "2026-06-23T09:03:00Z",
  },
  {
    id: "suspicious-username",
    platform: "X",
    account: "@LeBong_News",
    type: "Similar username",
    classification: "SUSPICIOUS",
    risk: "MEDIUM",
    source: "Unofficial",
    detectedAt: "2026-06-23T09:03:30Z",
    optional: true,
  },
  {
    id: "likely-deepfake",
    platform: "TikTok",
    account: "@LeBongOfficial",
    type: "Fake sponsorship advertisement",
    classification: "LIKELY_DEEPFAKE",
    risk: "CRITICAL",
    source: "Unofficial",
    faceMatch: 96,
    voiceMatch: 89,
    deepfakeProbability: 94,
    sponsorValidation: "Not registered",
    detectedAt: "2026-06-23T09:04:00Z",
  },
];

export const CRITICAL_FINDING_ID = "likely-deepfake";

// Evidence reasons for the critical finding review.
export const DEEPFAKE_REASONS = [
  "It was published by an unofficial account.",
  "The creator's face matched with 96% similarity.",
  "The creator's voice matched with 89% similarity.",
  "The advertised sponsor is not registered.",
  "The media contains simulated manipulation indicators.",
  "The simulated deepfake probability is 94%.",
];

export const DEEPFAKE_CONCLUSION =
  "This is likely an unauthorised deepfake sponsorship using the creator's identity.";

// ----- Incident report -------------------------------------------------

export const REQUESTED_ACTIONS = [
  "Prepare platform report",
  "Prepare takedown request",
  "Save evidence package",
  "Notify sponsor",
  "Escalate for manual review",
];

export const EVIDENCE_ITEMS = [
  "SHA-256 ownership record",
  "Video fingerprint comparison (VF-92AC-71F8-B204)",
  "Audio fingerprint comparison (AF-441D-09E7-C382)",
  "Face identity match report (96%)",
  "Voice identity match report (89%)",
  "Sponsor validation result (Not registered)",
];

export const INCIDENT_RESULT = {
  incidentId: "CTS-INC-2026-0042",
  priority: "Critical",
  evidenceCount: 6,
  recommendedAction: "Immediate platform report and takedown request",
  status: "Ready for response",
};

// Technical tooltip glossary.
export const GLOSSARY: Record<string, string> = {
  "SHA-256":
    "A cryptographic hash uniquely fingerprinting the exact file bytes. Any change to the file produces a completely different hash.",
  "Video fingerprint":
    "A simulated perceptual signature of the visual stream, used to detect re-encoded or reuploaded copies.",
  "Audio fingerprint":
    "A simulated perceptual signature of the audio stream, used to match copies even after compression.",
  "Face match":
    "Simulated similarity between faces in suspicious media and the creator's registered face reference.",
  "Voice match":
    "Simulated similarity between the voice in suspicious media and the creator's registered voice reference.",
  "Deepfake probability":
    "A simulated likelihood that the media was synthetically generated or manipulated.",
  "Sponsor validation":
    "Checks whether the advertised sponsor is a registered, confirmed partner of the creator.",
};

export function classificationLabel(c: Classification): string {
  switch (c) {
    case "AUTHENTIC":
      return "Authentic";
    case "UNAUTHORIZED_REDISTRIBUTION":
      return "Unauthorised Redistribution";
    case "SUSPICIOUS":
      return "Suspicious";
    case "LIKELY_DEEPFAKE":
      return "Likely Deepfake";
  }
}

export function severityClass(c: Classification): string {
  switch (c) {
    case "AUTHENTIC":
      return "sev-authentic";
    case "UNAUTHORIZED_REDISTRIBUTION":
      return "sev-unauthorized";
    case "SUSPICIOUS":
      return "sev-suspicious";
    case "LIKELY_DEEPFAKE":
      return "sev-critical";
  }
}

export function riskChipClass(r: Risk): string {
  switch (r) {
    case "LOW":
      return "chip-green";
    case "MEDIUM":
      return "chip-amber";
    case "HIGH":
      return "chip-amber";
    case "CRITICAL":
      return "chip-critical";
  }
}

export function classChipClass(c: Classification): string {
  switch (c) {
    case "AUTHENTIC":
      return "chip-green";
    case "UNAUTHORIZED_REDISTRIBUTION":
      return "chip-amber";
    case "SUSPICIOUS":
      return "chip-violet";
    case "LIKELY_DEEPFAKE":
      return "chip-critical";
  }
}
