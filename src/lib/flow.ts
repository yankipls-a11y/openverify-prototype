export type Surface = "intro" | "platform" | "openverify" | "wallet" | "done";

export type FlowStepId =
  | "intro"
  | "browse"
  | "age-gate"
  | "handoff"
  | "wallet-request"
  | "capture-id"
  | "capture-selfie"
  | "issuing"
  | "credential-ready"
  | "presenting"
  | "verifying"
  | "unlocked";

export type FlowStep = {
  id: FlowStepId;
  surface: Surface;
  phase: 1 | 2 | 3 | 0;
  guideTitle: string;
  guideBody: string;
  tip: string;
  primaryLabel: string;
  secondaryLabel?: string;
};

/** Guided end-user journey mapped from prototype-ver1.pptx */
export const FLOW: FlowStep[] = [
  {
    id: "intro",
    surface: "intro",
    phase: 0,
    guideTitle: "You’re the viewer",
    guideBody:
      "This guided prototype walks the OpenVerify age check the way a real person would experience it: platform → wallet → proof → unlock.",
    tip: "No real ID or biometrics are used — everything is simulated.",
    primaryLabel: "Start browsing StreamHouse",
  },
  {
    id: "browse",
    surface: "platform",
    phase: 1,
    guideTitle: "Browse the catalog",
    guideBody:
      "StreamHouse looks like a normal streaming site. Pick the age-restricted premiere to trigger verification.",
    tip: "Only the locked title needs an age proof.",
    primaryLabel: "Open Night Harbor (18+)",
  },
  {
    id: "age-gate",
    surface: "platform",
    phase: 1,
    guideTitle: "Platform blocks the page",
    guideBody:
      "The platform doesn’t ask for your birthday. It sends an Age Verification Request to OpenVerify instead.",
    tip: "Phase 1 · Request",
    primaryLabel: "Continue with OpenVerify",
  },
  {
    id: "handoff",
    surface: "openverify",
    phase: 1,
    guideTitle: "OpenVerify coordinates",
    guideBody:
      "OpenVerify checks the request (platform_id, Age ≥ 18 claim, user reference), then opens your wallet over DIDComm / QR.",
    tip: "HTTPS / TLS between platform and OpenVerify",
    primaryLabel: "Open wallet",
  },
  {
    id: "wallet-request",
    surface: "wallet",
    phase: 1,
    guideTitle: "Approve the request",
    guideBody:
      "Your wallet shows what StreamHouse wants: a proof of Age ≥ 18. Approve to continue. You still need a credential if this is the first time.",
    tip: "Phase 1 ends when you approve",
    primaryLabel: "Approve request",
  },
  {
    id: "capture-id",
    surface: "wallet",
    phase: 2,
    guideTitle: "Submit a government ID",
    guideBody:
      "Issuance starts. The wallet guides you to capture a government-issued ID so date of birth can be checked once.",
    tip: "Phase 2 · Issuance",
    primaryLabel: "Capture ID",
  },
  {
    id: "capture-selfie",
    surface: "wallet",
    phase: 2,
    guideTitle: "Match with a selfie",
    guideBody:
      "A live selfie is matched to the document holder, then sent with the ID to the Identity Verification Service.",
    tip: "Selfie stays in the verification path — not with StreamHouse",
    primaryLabel: "Take selfie",
  },
  {
    id: "issuing",
    surface: "wallet",
    phase: 2,
    guideTitle: "Credential is minted",
    guideBody:
      "Issuance extracts DoB once, produces ageOver18: 1, and prepares a Credential Offer with schema, definition, and revocation info.",
    tip: "Watch the simulated checks complete",
    primaryLabel: "Continue",
  },
  {
    id: "credential-ready",
    surface: "wallet",
    phase: 2,
    guideTitle: "Store the signed credential",
    guideBody:
      "The wallet includes a Link Secret, requests the credential, and stores the signed ageOver18 credential for reuse.",
    tip: "Phase 2 complete",
    primaryLabel: "Store in wallet",
  },
  {
    id: "presenting",
    surface: "wallet",
    phase: 3,
    guideTitle: "Generate a zero-knowledge proof",
    guideBody:
      "OpenVerify sends a presentation request. Your wallet answers with a ZKP for Age ≥ 18 — without revealing your birthday.",
    tip: "Phase 3 · Presentation",
    primaryLabel: "Generate proof",
  },
  {
    id: "verifying",
    surface: "openverify",
    phase: 3,
    guideTitle: "OpenVerify verifies",
    guideBody:
      "OpenVerify checks revocation, credential definition, issuer trust, and independent verifier signals, then returns a decision to StreamHouse.",
    tip: "Platform never sees your ID or DoB",
    primaryLabel: "Return to StreamHouse",
  },
  {
    id: "unlocked",
    surface: "done",
    phase: 3,
    guideTitle: "Access granted",
    guideBody:
      "StreamHouse unlocks Night Harbor. Next time you can prove Age ≥ 18 from the stored credential without scanning ID again.",
    tip: "Prototype complete",
    primaryLabel: "Replay from the start",
    secondaryLabel: "Browse catalog again",
  },
];

export function stepIndex(id: FlowStepId) {
  return FLOW.findIndex((s) => s.id === id);
}
