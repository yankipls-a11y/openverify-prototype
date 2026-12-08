export type PhaseId = 1 | 2 | 3;

export type Actor =
  | "user"
  | "platform"
  | "openverify"
  | "wallet"
  | "idv"
  | "issuance"
  | "registry"
  | "verifiers";

export type Step = {
  id: string;
  phase: PhaseId;
  title: string;
  summary: string;
  actors: Actor[];
  detail: string[];
  actionLabel: string;
  screen:
    | "gate"
    | "route"
    | "request-check"
    | "wallet-approve"
    | "id-capture"
    | "selfie"
    | "idv"
    | "credential"
    | "offer"
    | "proof"
    | "registry"
    | "verifiers"
    | "decision"
    | "granted";
};

export const PHASES: Record<
  PhaseId,
  { label: string; title: string; blurb: string }
> = {
  1: {
    label: "Phase 1",
    title: "Request",
    blurb: "Age-gated access triggers an OpenVerify verification request.",
  },
  2: {
    label: "Phase 2",
    title: "Issuance",
    blurb: "The wallet collects ID + selfie and receives an ageOver18 credential.",
  },
  3: {
    label: "Phase 3",
    title: "Presentation",
    blurb: "A zero-knowledge proof is verified against trust and revocation data.",
  },
};

export const STEPS: Step[] = [
  {
    id: "p1-gate",
    phase: 1,
    title: "Age-restricted page",
    summary: "User attempts to access an age-restricted page of the platform.",
    actors: ["user", "platform"],
    detail: [
      "Platform blocks content until age is proven.",
      "No birth date is collected by the platform itself.",
    ],
    actionLabel: "Request access",
    screen: "gate",
  },
  {
    id: "p1-route",
    phase: 1,
    title: "Route to OpenVerify",
    summary: "Platform routes the user request to OpenVerify over HTTPS / TLS.",
    actors: ["platform", "openverify"],
    detail: [
      "Age Verification Request is opened securely.",
      "OpenVerify acts as the coordinator for the rest of the flow.",
    ],
    actionLabel: "Continue to OpenVerify",
    screen: "route",
  },
  {
    id: "p1-check",
    phase: 1,
    title: "Verify the request",
    summary: "OpenVerify inspects the incoming verification request attributes.",
    actors: ["openverify"],
    detail: ["platform_id", "claim (Age ≥ 18)", "user_reference", "…and other attributes"],
    actionLabel: "Send to wallet",
    screen: "request-check",
  },
  {
    id: "p1-approve",
    phase: 1,
    title: "Wallet approval",
    summary:
      "OpenVerify routes the request to the user wallet. The user is asked for approval.",
    actors: ["openverify", "wallet", "user"],
    detail: [
      "Delivery via DIDComm plus QR code / deep link.",
      "User replies with approval before any credential work begins.",
    ],
    actionLabel: "Approve in wallet",
    screen: "wallet-approve",
  },
  {
    id: "p2-id",
    phase: 2,
    title: "Submit government ID",
    summary: "The wallet guides the user through identity verification.",
    actors: ["user", "wallet"],
    detail: ["Capture a government-issued ID for one-time age extraction."],
    actionLabel: "Submit ID",
    screen: "id-capture",
  },
  {
    id: "p2-selfie",
    phase: 2,
    title: "Submit selfie",
    summary: "A live selfie is matched to the submitted identity document.",
    actors: ["user", "wallet"],
    detail: ["Selfie match proves the document belongs to the current holder."],
    actionLabel: "Submit selfie",
    screen: "selfie",
  },
  {
    id: "p2-idv",
    phase: 2,
    title: "Identity verification",
    summary:
      "ID is sent to the Identity Verification Service, which returns the result to OpenVerify Issuance.",
    actors: ["wallet", "idv", "issuance"],
    detail: [
      "Identity Verification Service checks the submitted identities.",
      "Authenticated user identities are forwarded to Issuance.",
    ],
    actionLabel: "Receive verification result",
    screen: "idv",
  },
  {
    id: "p2-cred",
    phase: 2,
    title: "Produce ageOver18",
    summary:
      "Issuance extracts date of birth once, checks it, and produces the ageOver18 credential.",
    actors: ["issuance"],
    detail: [
      "User DoB from government ID",
      "ageOver18: 1",
      "DoB itself is not retained as a reusable platform claim.",
    ],
    actionLabel: "Create credential offer",
    screen: "credential",
  },
  {
    id: "p2-offer",
    phase: 2,
    title: "Offer, request, store",
    summary:
      "OpenVerify sends a Credential Offer. The wallet includes a Link Secret, requests, and stores the signed credential.",
    actors: ["openverify", "wallet"],
    detail: [
      "Issuer contacts registries for schema, credential definition, and revocation info.",
      "Offer → Request (+ Link Secret) → Signed Credential → wallet storage.",
      "Transport: DIDComm",
    ],
    actionLabel: "Store credential",
    screen: "offer",
  },
  {
    id: "p3-proof",
    phase: 3,
    title: "Proof request",
    summary:
      "OpenVerify sends a presentation request. The wallet fulfills it with a zero-knowledge proof.",
    actors: ["openverify", "wallet"],
    detail: [
      "Presentation Request travels over DIDComm.",
      "Wallet generates a ZKP for Age ≥ 18 + session challenge.",
    ],
    actionLabel: "Generate ZKP",
    screen: "proof",
  },
  {
    id: "p3-registry",
    phase: 3,
    title: "Check issuer trust",
    summary:
      "OpenVerify receives the proof and verifies attributes, including the credential issuer.",
    actors: ["openverify", "registry"],
    detail: [
      "Revocation info",
      "Credential definition info",
      "Issuer ID against the Trust Registry",
    ],
    actionLabel: "Consult verifiers",
    screen: "registry",
  },
  {
    id: "p3-verifiers",
    phase: 3,
    title: "Independent verifiers",
    summary:
      "OpenVerify contacts independent verifiers and makes a coordinated decision.",
    actors: ["openverify", "verifiers"],
    detail: ["Issuer trust", "Proof claim", "Credential validity"],
    actionLabel: "Finalize decision",
    screen: "verifiers",
  },
  {
    id: "p3-decision",
    phase: 3,
    title: "Decision to platform",
    summary: "OpenVerify sends the verification decision to the platform over HTTPS / TLS.",
    actors: ["openverify", "platform"],
    detail: ["Platform never sees the raw identity document or date of birth."],
    actionLabel: "Notify the user",
    screen: "decision",
  },
  {
    id: "p3-granted",
    phase: 3,
    title: "Access granted",
    summary: "Platform sends the final verified result to the user and unlocks content.",
    actors: ["platform", "user"],
    detail: ["Status: Verified", "Age-restricted page is now available."],
    actionLabel: "Start over",
    screen: "granted",
  },
];

export const ACTOR_META: Record<
  Actor,
  { label: string; short: string; tone: string }
> = {
  user: { label: "User", short: "You", tone: "actor-user" },
  platform: { label: "Platform", short: "App", tone: "actor-platform" },
  openverify: { label: "OpenVerify", short: "OV", tone: "actor-ov" },
  wallet: { label: "User Wallet", short: "Wallet", tone: "actor-wallet" },
  idv: {
    label: "Identity Verification Service",
    short: "IDV",
    tone: "actor-idv",
  },
  issuance: {
    label: "Issuance Service",
    short: "Issue",
    tone: "actor-issue",
  },
  registry: { label: "Trust Registry", short: "Trust", tone: "actor-registry" },
  verifiers: {
    label: "Independent Verifiers",
    short: "Peers",
    tone: "actor-verifiers",
  },
};
