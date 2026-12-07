"use client";

import type { FlowStepId } from "@/lib/flow";
import { Badge } from "@/components/ui/badge";
import { QrMark, ActorGlyph } from "@/components/prototype/icons";

export function IntroSurface() {
  return (
    <div className="surface intro-surface">
      <div className="intro-hero">
        <div className="intro-mark" aria-hidden>
          <ActorGlyph actor="openverify" />
        </div>
        <p className="surface-kicker">OpenVerify guided prototype</p>
        <h1>Prove you’re 18+ without handing over your birthday</h1>
        <p>
          Follow a single viewer path across StreamHouse, OpenVerify, and a digital
          wallet — the same request → issuance → presentation flow from the deck.
        </p>
        <div className="intro-phases">
          <div>
            <span>1</span>
            Request
          </div>
          <div>
            <span>2</span>
            Issuance
          </div>
          <div>
            <span>3</span>
            Presentation
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlatformSurface({
  stepId,
  onSelectTitle,
}: {
  stepId: FlowStepId;
  onSelectTitle?: () => void;
}) {
  const locked = stepId === "browse" || stepId === "age-gate";
  const unlocked = stepId === "unlocked";
  const gating = stepId === "age-gate";

  return (
    <div className={`surface platform-surface ${gating ? "is-gated" : ""}`}>
      <header className="platform-nav">
        <strong className="platform-logo">StreamHouse</strong>
        <nav>
          <span>Home</span>
          <span>Series</span>
          <span>Movies</span>
          <span className="is-active">Premiere</span>
        </nav>
        <div className="platform-avatar" aria-hidden />
      </header>

      {!gating ? (
        <>
          <section className="platform-hero-banner">
            <p className="surface-kicker">Tonight on StreamHouse</p>
            <h2>Catalog picks</h2>
            <p>Choose a title. Age-restricted premieres need an OpenVerify proof.</p>
          </section>

          <div className="title-grid">
            <button type="button" className="title-card is-open" disabled>
              <div className="title-art art-a" />
              <div className="title-meta">
                <strong>Cedar Line</strong>
                <span>Drama · All ages</span>
              </div>
            </button>
            <button
              type="button"
              className={`title-card ${locked && !unlocked ? "is-locked" : "is-unlocked"}`}
              onClick={onSelectTitle}
              disabled={stepId !== "browse"}
            >
              <div className="title-art art-b">
                {locked && !unlocked ? <span className="lock-badge">18+</span> : null}
                {unlocked ? <span className="lock-badge success">Verified</span> : null}
              </div>
              <div className="title-meta">
                <strong>Night Harbor</strong>
                <span>Thriller · Age-restricted</span>
              </div>
            </button>
            <button type="button" className="title-card is-open" disabled>
              <div className="title-art art-c" />
              <div className="title-meta">
                <strong>Paper Kites</strong>
                <span>Documentary · All ages</span>
              </div>
            </button>
          </div>
        </>
      ) : (
        <section className="age-gate-panel">
          <div className="age-gate-copy">
            <div className="gate-pill" aria-hidden>
              18+
            </div>
            <h2>Night Harbor is age-restricted</h2>
            <p>
              StreamHouse needs proof that you are 18 or older. Your date of birth
              stays in your wallet — the platform only receives a verification result.
            </p>
            <div className="gate-tags">
              <Badge variant="secondary">Selective disclosure</Badge>
              <Badge variant="outline">OpenVerify</Badge>
            </div>
          </div>
          <div className="age-gate-poster art-b" aria-hidden />
        </section>
      )}

      {unlocked ? (
        <section className="watch-panel">
          <div className="watch-stage art-b">
            <button type="button" className="play-btn" aria-label="Play">
              ▶
            </button>
          </div>
          <div>
            <Badge>Verified access</Badge>
            <h3>Night Harbor</h3>
            <p>
              Enjoy the premiere. Your ageOver18 credential remains in the wallet for
              the next proof request.
            </p>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export function OpenVerifySurface({
  stepId,
  checks,
}: {
  stepId: FlowStepId;
  checks: string[];
}) {
  const verifying = stepId === "verifying";
  return (
    <div className="surface ov-surface">
      <header className="ov-surface-head">
        <div className="ov-badge">
          <ActorGlyph actor="openverify" />
        </div>
        <div>
          <p className="surface-kicker">OpenVerify coordinator</p>
          <h2>{verifying ? "Checking your proof" : "Age verification request"}</h2>
        </div>
      </header>

      <div className="ov-request-card">
        <div className="ov-row">
          <span>Platform</span>
          <strong>StreamHouse</strong>
        </div>
        <div className="ov-row">
          <span>Claim</span>
          <strong>Age ≥ 18</strong>
        </div>
        <div className="ov-row">
          <span>User reference</span>
          <strong>sess_8f2a…c91</strong>
        </div>
        <div className="ov-row">
          <span>Transport</span>
          <strong>HTTPS / TLS</strong>
        </div>
      </div>

      <ul className="ov-checklist">
        {checks.map((item, i) => (
          <li key={item} className={i < checks.length ? "is-done" : ""}>
            <span className="check-dot" />
            {item}
          </li>
        ))}
      </ul>

      {!verifying ? (
        <div className="ov-qr-row">
          <QrMark className="size-24" />
          <div>
            <p className="surface-kicker">Wallet handoff</p>
            <p>Scan the QR or continue in the OpenVerify wallet to approve.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function WalletSurface({
  stepId,
  issuingProgress,
}: {
  stepId: FlowStepId;
  issuingProgress: number;
}) {
  return (
    <div className="surface wallet-surface">
      <div className="phone">
        <div className="phone-bar" />
        <p className="surface-kicker">OpenVerify Wallet</p>

        {stepId === "wallet-request" ? (
          <>
            <h2>Approve age proof?</h2>
            <p className="phone-copy">
              <strong>StreamHouse</strong> requests a proof of <strong>Age ≥ 18</strong>.
              Your birthday never leaves this wallet.
            </p>
            <div className="wallet-claim">
              <span className="size-10 shrink-0 text-[var(--ov-deep)]">
                <ActorGlyph actor="platform" />
              </span>
              <div>
                <strong>Presentation request</strong>
                <span>Claim · ageOver18</span>
              </div>
            </div>
            <div className="wallet-chips">
              <span>DIDComm</span>
              <span>QR / Link</span>
            </div>
          </>
        ) : null}

        {stepId === "capture-id" ? (
          <>
            <h2>Scan government ID</h2>
            <p className="phone-copy">
              Capture a passport or driver’s license. Issuance will read date of birth
              once.
            </p>
            <div className="id-frame">
              <div className="id-frame-guide" />
              <span>Align ID inside the frame</span>
            </div>
          </>
        ) : null}

        {stepId === "capture-selfie" ? (
          <>
            <h2>Take a live selfie</h2>
            <p className="phone-copy">Match your face to the document photo.</p>
            <div className="selfie-frame">
              <div className="selfie-oval" />
              <span>Hold steady</span>
            </div>
          </>
        ) : null}

        {stepId === "issuing" ? (
          <>
            <h2>Creating ageOver18</h2>
            <p className="phone-copy">
              Identity Verification and Issuance are checking your document and minting
              the credential.
            </p>
            <div className="issue-meter">
              <div style={{ width: `${issuingProgress}%` }} />
            </div>
            <ul className="issue-list">
              <li className={issuingProgress > 20 ? "is-done" : ""}>
                IDV authenticated identity
              </li>
              <li className={issuingProgress > 45 ? "is-done" : ""}>
                DoB checked → ageOver18: 1
              </li>
              <li className={issuingProgress > 70 ? "is-done" : ""}>
                Schema / CredDef / revocation
              </li>
              <li className={issuingProgress > 90 ? "is-done" : ""}>
                Credential offer ready
              </li>
            </ul>
          </>
        ) : null}

        {stepId === "credential-ready" ? (
          <>
            <h2>Credential ready</h2>
            <p className="phone-copy">
              Review the offer, attach your Link Secret, and store the signed credential.
            </p>
            <div className="cred-sheet">
              <div>
                <span>Attribute</span>
                <strong>ageOver18</strong>
              </div>
              <div>
                <span>Value</span>
                <strong>1</strong>
              </div>
              <div>
                <span>Issuer</span>
                <strong>OpenVerify Issuance</strong>
              </div>
            </div>
          </>
        ) : null}

        {stepId === "presenting" ? (
          <>
            <h2>Build zero-knowledge proof</h2>
            <p className="phone-copy">
              Using your stored ageOver18 credential and the session challenge from
              OpenVerify.
            </p>
            <div className="zkp-pulse" aria-hidden>
              ZKP
            </div>
            <div className="wallet-chips">
              <span>No DoB shared</span>
              <span>Revocation checked</span>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function DoneSurface() {
  return (
    <div className="surface done-surface">
      <PlatformSurface stepId="unlocked" />
    </div>
  );
}
