"use client";

import type { FlowStepId } from "@/lib/flow";
import { Badge } from "@/components/ui/badge";
import { ActorGlyph } from "@/components/prototype/icons";

export function IntroSurface() {
  return (
    <div className="surface intro-surface">
      <div className="intro-hero">
        <div className="intro-mark" aria-hidden>
          <ActorGlyph actor="openverify" />
        </div>
        <p className="surface-kicker">Prototype version 2 - section 6.2 / section 6.3</p>
        <h1>Prove you’re 18+ without handing over your birthday</h1>
        <p>
          New users get a credential once with on-device ID + selfie checks. Returning
          users only present a zero-knowledge proof to the platform’s chosen verifier.
        </p>
        <div className="intro-phases">
          <div>
            <span>1</span>
            Gate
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
  hasCredential,
}: {
  stepId: FlowStepId;
  onSelectTitle?: () => void;
  hasCredential?: boolean;
}) {
  const catalog =
    stepId === "browse" ||
    stepId === "ask-again" ||
    stepId === "unlocked";
  const gating = stepId === "age-gate";
  const presentation = stepId === "presentation-request";
  const unlocked = stepId === "unlocked";
  const lockedTitle = !hasCredential && !unlocked;

  return (
    <div className="surface platform-surface">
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

      {catalog ? (
        <>
          <section className="platform-hero-banner">
            <p className="surface-kicker">Tonight on StreamHouse</p>
            <h2>
              {stepId === "ask-again"
                ? "Try Night Harbor again"
                : "Catalog picks"}
            </h2>
            <p>
              {stepId === "ask-again"
                ? "You have a credential now. Request the 18+ area so the platform can send a presentation request."
                : "Age-restricted premieres need an OpenVerify proof - not your birthday."}
            </p>
          </section>

          <div className="title-grid">
            <button type="button" className="title-card is-open" disabled>
              <div className="title-art art-a" />
              <div className="title-meta">
                <strong>Cedar Line</strong>
                <span>Drama - All ages</span>
              </div>
            </button>
            <button
              type="button"
              className={`title-card ${
                unlocked ? "is-unlocked" : lockedTitle ? "is-locked" : "is-unlocked"
              }`}
              onClick={onSelectTitle}
              disabled={
                !(stepId === "browse" || stepId === "ask-again")
              }
            >
              <div className="title-art art-b">
                {unlocked ? (
                  <span className="lock-badge success">Verified</span>
                ) : lockedTitle ? (
                  <span className="lock-badge">18+</span>
                ) : (
                  <span className="lock-badge success">Credential ready</span>
                )}
              </div>
              <div className="title-meta">
                <strong>Night Harbor</strong>
                <span>Thriller - Age-restricted</span>
              </div>
            </button>
            <button type="button" className="title-card is-open" disabled>
              <div className="title-art art-c" />
              <div className="title-meta">
                <strong>Paper Kites</strong>
                <span>Documentary - All ages</span>
              </div>
            </button>
          </div>
        </>
      ) : null}

      {gating ? (
        <section className="age-gate-panel">
          <div className="age-gate-copy">
            <div className="gate-pill" aria-hidden>
              18+
            </div>
            <h2>This area needs an age check</h2>
            <p>
              StreamHouse points you to your OpenVerify wallet. Complete verification
              there - the platform only learns pass or fail later.
            </p>
            <div className="gate-tags">
              <Badge variant="secondary">No birthdate collected</Badge>
              <Badge
                variant="outline"
                className="border-white/35 bg-white/10 text-white"
              >
                Open wallet to continue
              </Badge>
            </div>
          </div>
          <div className="age-gate-poster art-b" aria-hidden />
        </section>
      ) : null}

      {presentation ? (
        <section className="presentation-panel">
          <div>
            <p className="surface-kicker light">Presentation request</p>
            <h2>Proof required for Night Harbor</h2>
            <p className="muted-light">
              StreamHouse chose a verifier from the signed trust registry and attached a
              one-time nonce. Predicates only - no attributes requested.
            </p>
          </div>
          <div className="request-sheet">
            <div>
              <span>Nonce</span>
              <strong>0xA7F3...91C2</strong>
            </div>
            <div>
              <span>Predicate</span>
              <strong>ageOver18 >= 1</strong>
            </div>
            <div>
              <span>Predicate</span>
              <strong>validUntil >= 202612</strong>
            </div>
            <div>
              <span>Verifier</span>
              <strong>ov-verifier-03</strong>
            </div>
            <div>
              <span>Registry</span>
              <strong>Signed trust registry</strong>
            </div>
          </div>
        </section>
      ) : null}

      {unlocked ? (
        <section className="watch-panel">
          <div className="watch-stage art-b">
            <button type="button" className="play-btn" aria-label="Play">
              Play
            </button>
          </div>
          <div>
            <Badge>Verified access</Badge>
            <h3>Night Harbor</h3>
            <p>
              Pass only. StreamHouse never received your ID, selfie, or birthdate.
            </p>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export function WalletSurface({
  stepId,
  checkProgress,
  issuingProgress,
}: {
  stepId: FlowStepId;
  checkProgress: number;
  issuingProgress: number;
}) {
  return (
    <div className="surface wallet-surface">
      <div className="phone">
        <div className="phone-bar" />
        <p className="surface-kicker">OpenVerify Wallet</p>

        {stepId === "route-pick" ? (
          <>
            <h2>How do you want to get a credential?</h2>
            <p className="phone-copy">
              All routes produce the same credential, so a platform cannot tell which
              one you used.
            </p>
            <div className="route-list">
              <button type="button" className="route-card is-preferred">
                <strong>ID and selfie</strong>
                <span>On-device document + face match</span>
              </button>
              <button type="button" className="route-card" disabled>
                <strong>Credit card and ID</strong>
                <span>Simulated later - disabled here</span>
              </button>
              <button type="button" className="route-card" disabled>
                <strong>In person (trusted authority)</strong>
                <span>e.g. ICBC counter - disabled here</span>
              </button>
            </div>
          </>
        ) : null}

        {stepId === "consent" ? (
          <>
            <h2>Before we scan</h2>
            <div className="consent-box">
              <p>
                OpenVerify will capture your ID and live selfies <strong>on this
                device</strong> to decide if you are 18+.
              </p>
              <ul>
                <li>Images stay in memory on the device</li>
                <li>Exact birthdate is deleted after the check</li>
                <li>Only a pass/fail result is used for issuance</li>
                <li>You can stop at any time before scanning</li>
              </ul>
            </div>
          </>
        ) : null}

        {stepId === "capture-id" ? (
          <>
            <h2>Scan government ID</h2>
            <p className="phone-copy">Align the document. Nothing is uploaded yet.</p>
            <div className="id-frame">
              <div className="id-frame-guide" />
              <span>On-device capture only</span>
            </div>
          </>
        ) : null}

        {stepId === "capture-selfie" ? (
          <>
            <h2>Live selfie angles</h2>
            <p className="phone-copy">
              Tilt high, then low. Gyroscope confirms the phone moved - blocking still
              photos and replayed video.
            </p>
            <div className="selfie-frame">
              <div className="selfie-oval" />
              <span>Move phone - high -> low</span>
            </div>
          </>
        ) : null}

        {stepId === "device-checks" ? (
          <>
            <h2>Checking on device</h2>
            <p className="phone-copy">
              Document authenticity, selfie match, and age calculation stay local.
            </p>
            <ul className="issue-list">
              <li className={checkProgress > 15 ? "is-done" : ""}>
                ID document appears genuine
              </li>
              <li className={checkProgress > 40 ? "is-done" : ""}>
                Selfies match ID photo
              </li>
              <li className={checkProgress > 65 ? "is-done" : ""}>
                Birthdate read in memory
              </li>
              <li className={checkProgress > 90 ? "is-done" : ""}>
                Result: pass - ageOver18
              </li>
            </ul>
          </>
        ) : null}

        {stepId === "discard" ? (
          <>
            <h2>Discarding sensitive data</h2>
            <p className="phone-copy">
              Images and the exact birthdate are wiped. A coarse 5-year range may remain
              for processing; the issuer only needs the pass result.
            </p>
            <div className="discard-grid">
              <div className="is-gone">ID image - deleted</div>
              <div className="is-gone">Selfies - deleted</div>
              <div className="is-gone">Exact DoB - deleted</div>
              <div className="is-kept">Pass result - kept</div>
              <div className="is-kept">5-year range - temporary</div>
            </div>
          </>
        ) : null}

        {stepId === "credential-ready" ? (
          <>
            <h2>Credential ready</h2>
            <p className="phone-copy">
              Signed by OpenVerify Issuance. Ready for presentation requests.
            </p>
            <div className="cred-sheet">
              <div>
                <span>ageOver18</span>
                <strong>1</strong>
              </div>
              <div>
                <span>validUntil</span>
                <strong>202711</strong>
              </div>
              <div>
                <span>schema / cred_def</span>
                <strong>did:prism...</strong>
              </div>
              <div>
                <span>rev_reg</span>
                <strong>linked</strong>
              </div>
            </div>
          </>
        ) : null}

        {stepId === "check-verifier" ? (
          <>
            <h2>Checking the verifier</h2>
            <p className="phone-copy">
              Fetch signed trust registry - verify OpenVerify signature - confirm
              ov-verifier-03 is listed.
            </p>
            <ul className="issue-list">
              <li className="is-done">Registry loaded over HTTPS</li>
              <li className="is-done">Trust Authority signature valid</li>
              <li className="is-done">ov-verifier-03 approved</li>
            </ul>
          </>
        ) : null}

        {stepId === "approve-proof" ? (
          <>
            <h2>Approve age proof?</h2>
            <p className="phone-copy">
              StreamHouse wants a proof for this session. Your birthday stays in the
              wallet.
            </p>
            <div className="wallet-claim">
              <span className="size-10 shrink-0 text-[var(--ov-deep)]">
                <ActorGlyph actor="platform" />
              </span>
              <div>
                <strong>Presentation request</strong>
                <span>ageOver18 >= 1 - validUntil - nonce</span>
              </div>
            </div>
            <div className="wallet-chips">
              <span>Verifier checked</span>
              <span>No attributes revealed</span>
            </div>
          </>
        ) : null}

        {stepId === "presenting" ? (
          <>
            <h2>Building zero-knowledge proof</h2>
            <p className="phone-copy">
              Bound to nonce 0xA7F3...91C2. Includes non-revocation witness data.
            </p>
            <div className="zkp-pulse" aria-hidden>
              ZKP
            </div>
            <div className="wallet-chips">
              <span>DIDComm -> verifier</span>
              <span>Unlinkable</span>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function IssuerSurface({ issuingProgress }: { issuingProgress: number }) {
  return (
    <div className="surface ov-surface">
      <header className="ov-surface-head">
        <div className="ov-badge">
          <ActorGlyph actor="openverify" />
        </div>
        <div>
          <p className="surface-kicker">OpenVerify Issuance App</p>
          <h2>AnonCreds credential issuance</h2>
        </div>
      </header>
      <p className="screen-note">
        The wallet sends a blinded link secret. The issuer signs without learning it,
        and keeps only a protected pass result linked to a revocation index.
      </p>
      <div className="issue-meter">
        <div style={{ width: `${issuingProgress}%` }} />
      </div>
      <ul className="issue-list">
        <li className={issuingProgress > 15 ? "is-done" : ""}>
          Credential offer (schema + cred_def + nonce)
        </li>
        <li className={issuingProgress > 35 ? "is-done" : ""}>
          Wallet verifies offer against did:prism
        </li>
        <li className={issuingProgress > 55 ? "is-done" : ""}>
          Credential request with blinded link secret
        </li>
        <li className={issuingProgress > 75 ? "is-done" : ""}>
          Issuer signs ageOver18 + validUntil
        </li>
        <li className={issuingProgress > 92 ? "is-done" : ""}>
          Deliver signature, rev_reg, witness -> wallet
        </li>
      </ul>
    </div>
  );
}

export function VerifierSurface({ checks }: { checks: string[] }) {
  return (
    <div className="surface ov-surface">
      <header className="ov-surface-head">
        <div className="ov-badge">
          <ActorGlyph actor="verifiers" />
        </div>
        <div>
          <p className="surface-kicker">ov-verifier-03</p>
          <h2>Checking Sam’s proof</h2>
        </div>
      </header>
      <div className="ov-request-card">
        <div className="ov-row">
          <span>Platform</span>
          <strong>StreamHouse</strong>
        </div>
        <div className="ov-row">
          <span>Nonce</span>
          <strong>0xA7F3...91C2</strong>
        </div>
        <div className="ov-row">
          <span>Registry</span>
          <strong>did:prism + trust registry</strong>
        </div>
      </div>
      <ul className="ov-checklist">
        {checks.map((item) => (
          <li key={item} className="is-done">
            <span className="check-dot" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DoneSurface({ hasCredential }: { hasCredential?: boolean }) {
  return (
    <div className="surface done-surface">
      <PlatformSurface stepId="unlocked" hasCredential={hasCredential} />
    </div>
  );
}
