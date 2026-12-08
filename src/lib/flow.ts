export type Surface =
  | "intro"
  | "platform"
  | "wallet"
  | "issuer"
  | "verifier"
  | "done";

export type FlowStepId =
  | "intro"
  | "browse"
  | "age-gate"
  | "route-pick"
  | "consent"
  | "capture-id"
  | "capture-selfie"
  | "device-checks"
  | "discard"
  | "issuing"
  | "credential-ready"
  | "ask-again"
  | "presentation-request"
  | "check-verifier"
  | "approve-proof"
  | "presenting"
  | "verifying"
  | "unlocked";

export type FlowStep = {
  id: FlowStepId;
  surface: Surface;
  phase: 0 | 1 | 2 | 3;
  guideTitle: string;
  guideBody: string;
  tip: string;
  primaryLabel: string;
  secondaryLabel?: string;
  /** Skip when the user already has a stored credential (section 6.3). */
  newUserOnly?: boolean;
};

/**
 * Guided journey aligned to Final Project Report section 6.2 (new user) and section 6.3 (returning).
 */
export const FLOW: FlowStep[] = [
  {
    id: "intro",
    surface: "intro",
    phase: 0,
    guideTitle: "You’re Sam, a new viewer",
    guideBody:
      "This walkthrough follows the INFO 4190 report: get a credential once (ID + selfie on device), then prove Age >= 18 to StreamHouse with a zero-knowledge proof.",
    tip: "No real IDs or biometrics - simulated only.",
    primaryLabel: "Start browsing StreamHouse",
  },
  {
    id: "browse",
    surface: "platform",
    phase: 1,
    guideTitle: "Open age-restricted content",
    guideBody:
      "StreamHouse is the demo platform. Night Harbor needs an 18+ check before it unlocks.",
    tip: "section 6.2 - Platform asks for an age check",
    primaryLabel: "Open Night Harbor (18+)",
  },
  {
    id: "age-gate",
    surface: "platform",
    phase: 1,
    guideTitle: "A check is needed",
    guideBody:
      "The platform shows that this area needs an age check and points you to your wallet. It never asks for your birthday.",
    tip: "section 6.2 step 1 - Frontend",
    primaryLabel: "Open wallet",
  },
  {
    id: "route-pick",
    surface: "wallet",
    phase: 2,
    guideTitle: "Choose how to get a credential",
    guideBody:
      "Three issuance routes exist in the design. This prototype walks the main one: ID and selfie match. The other two stay visible but disabled.",
    tip: "section 4.1 - ID + selfie is the primary route",
    primaryLabel: "Use ID and selfie",
    newUserOnly: true,
  },
  {
    id: "consent",
    surface: "wallet",
    phase: 2,
    guideTitle: "Consent before anything is scanned",
    guideBody:
      "Nothing is captured until you agree. The notice covers on-device ID/selfie checks and that images are deleted after the pass/fail decision (FR-09).",
    tip: "section 6.2 step 2 - Consent",
    primaryLabel: "I agree - continue",
    newUserOnly: true,
  },
  {
    id: "capture-id",
    surface: "wallet",
    phase: 2,
    guideTitle: "Capture government ID",
    guideBody:
      "The local application photographs the ID on your device. The image stays in memory - it is not uploaded to StreamHouse or OpenVerify.",
    tip: "section 6.2 step 3 - Capture",
    primaryLabel: "Capture ID",
    newUserOnly: true,
  },
  {
    id: "capture-selfie",
    surface: "wallet",
    phase: 2,
    guideTitle: "Capture live selfies",
    guideBody:
      "Move the phone through high and low angles so a still photo or replayed video cannot pass. Motion sensing confirms the angle changed.",
    tip: "section 4.1.1 - Angle prompts",
    primaryLabel: "Capture selfies",
    newUserOnly: true,
  },
  {
    id: "device-checks",
    surface: "wallet",
    phase: 2,
    guideTitle: "Checks run on the device",
    guideBody:
      "On device: verify the ID document, match selfies to the ID photo, read birthdate in memory, and decide pass or fail for 18+. A fail issues nothing.",
    tip: "section 6.2 step 4 - On-device checks",
    primaryLabel: "Run checks",
    newUserOnly: true,
  },
  {
    id: "discard",
    surface: "wallet",
    phase: 2,
    guideTitle: "Save the pass - discard the rest",
    guideBody:
      "Images and the exact birthdate are deleted. Only a pass result (plus a coarse 5-year age range for processing) remains to request a credential.",
    tip: "section 6.2 step 5 - Save and discard",
    primaryLabel: "Discard sensitive data",
    newUserOnly: true,
  },
  {
    id: "issuing",
    surface: "issuer",
    phase: 2,
    guideTitle: "OpenVerify issues the credential",
    guideBody:
      "AnonCreds issuance: offer -> wallet request with a blinded link secret -> issuer signs ageOver18 and validUntil -> wallet stores the signed credential.",
    tip: "section 6.2 step 6 - section 5.3 Issuance",
    primaryLabel: "Continue issuance",
    newUserOnly: true,
  },
  {
    id: "credential-ready",
    surface: "wallet",
    phase: 2,
    guideTitle: "Credential stored in the wallet",
    guideBody:
      "The wallet holds ageOver18: 1 and validUntil (month precision). No name, birthdate, or ID number is in the credential.",
    tip: "section 5.4 - Credential format",
    primaryLabel: "Return to StreamHouse",
    newUserOnly: true,
  },
  {
    id: "ask-again",
    surface: "platform",
    phase: 3,
    guideTitle: "Ask for the 18+ area again",
    guideBody:
      "With a credential in the wallet, Sam requests Night Harbor again. The platform prepares a presentation request - it still never sees the ID.",
    tip: "section 6.2 step 7 - Ask again",
    primaryLabel: "Request access again",
  },
  {
    id: "presentation-request",
    surface: "platform",
    phase: 3,
    guideTitle: "Platform sends a presentation request",
    guideBody:
      "The request includes a one-time number (nonce), two predicates (ageOver18 >= 1 and validUntil not expired), and a verifier chosen from the signed trust registry.",
    tip: "section 4.2 - section 5.5 Presentation request",
    primaryLabel: "Send to wallet",
  },
  {
    id: "check-verifier",
    surface: "wallet",
    phase: 3,
    guideTitle: "Wallet checks the verifier",
    guideBody:
      "Before approving, the wallet loads the signed trust registry over HTTPS, checks OpenVerify’s signature, and confirms the named verifier is listed.",
    tip: "section 6.2 step 8 - Check the verifier",
    primaryLabel: "Verifier looks good",
  },
  {
    id: "approve-proof",
    surface: "wallet",
    phase: 3,
    guideTitle: "Approve the proof request",
    guideBody:
      "Sam approves sharing a proof of Age >= 18 for this session. The wallet will not reveal name, birthdate, or which issuance route was used.",
    tip: "section 6.2 step 8 - User approval",
    primaryLabel: "Approve proof",
  },
  {
    id: "presenting",
    surface: "wallet",
    phase: 3,
    guideTitle: "Build the zero-knowledge proof",
    guideBody:
      "The wallet builds a ZKP tied to the nonce: credential says 18+, signed by an approved issuer, not expired, not revoked - without identifying Sam.",
    tip: "section 6.2 step 9 - Prove",
    primaryLabel: "Send proof to verifier",
  },
  {
    id: "verifying",
    surface: "verifier",
    phase: 3,
    guideTitle: "Verifier checks the proof",
    guideBody:
      "The verifier confirms the issuer is in the signed trust registry, loads keys and revocation data from did:prism, verifies the proof, and ensures the nonce is unused.",
    tip: "section 6.2 step 10 - Verify",
    primaryLabel: "Return pass to platform",
  },
  {
    id: "unlocked",
    surface: "done",
    phase: 3,
    guideTitle: "Access granted",
    guideBody:
      "The verifier returns pass. StreamHouse unlocks Night Harbor and learns nothing else. Next visit can skip issuance (section 6.3).",
    tip: "section 6.2 step 11 - Result",
    primaryLabel: "Replay as a new user",
    secondaryLabel: "Try as returning user",
  },
];

export function stepIndex(id: FlowStepId) {
  return FLOW.findIndex((s) => s.id === id);
}

export function nextIndex(
  current: number,
  hasCredential: boolean,
  direction: 1 | -1 = 1,
) {
  let i = current + direction;
  while (i >= 0 && i < FLOW.length) {
    const step = FLOW[i];
    if (hasCredential && step.newUserOnly) {
      i += direction;
      continue;
    }
    return i;
  }
  return Math.max(0, Math.min(FLOW.length - 1, current));
}
