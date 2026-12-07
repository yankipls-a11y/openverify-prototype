"use client";

import { QrMark, ActorGlyph } from "./icons";
import type { Step } from "@/lib/steps";
import { ACTOR_META } from "@/lib/steps";
import { Badge } from "@/components/ui/badge";

function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`ov-panel animate-in fade-in-0 slide-in-from-bottom-2 duration-500 ${className}`}>
      {children}
    </div>
  );
}

function Node({
  actor,
  label,
  active = false,
}: {
  actor: Step["actors"][number];
  label?: string;
  active?: boolean;
}) {
  const meta = ACTOR_META[actor];
  return (
    <div className={`ov-node ${meta.tone} ${active ? "is-active" : ""}`}>
      <div className="ov-node-icon">
        <ActorGlyph actor={actor} />
      </div>
      <span>{label ?? meta.label}</span>
    </div>
  );
}

function FlowArrow({ label }: { label?: string }) {
  return (
    <div className="ov-arrow" aria-hidden>
      <div className="ov-arrow-line" />
      {label ? <span className="ov-arrow-label">{label}</span> : null}
    </div>
  );
}

export function StepScreen({ step }: { step: Step }) {
  switch (step.screen) {
    case "gate":
      return (
        <Panel className="gate-screen">
          <div className="gate-hero">
            <div className="gate-lock" aria-hidden>
              <span>18+</span>
            </div>
            <h3>StreamHouse Premiere</h3>
            <p>
              This title is age-restricted. Prove you are 18 or older without
              sharing your birth date with the platform.
            </p>
            <div className="gate-meta">
              <Badge variant="secondary">Age-restricted</Badge>
              <Badge variant="outline">Selective disclosure</Badge>
            </div>
          </div>
          <div className="gate-side">
            <Node actor="user" active />
            <FlowArrow label="attempt access" />
            <Node actor="platform" active />
          </div>
        </Panel>
      );

    case "route":
      return (
        <Panel>
          <div className="diagram-row">
            <Node actor="platform" active />
            <FlowArrow label="HTTPS / TLS" />
            <Node actor="openverify" active />
          </div>
          <div className="callout">
            <strong>Age Verification Request</strong>
            <p>Platform hands the session off to OpenVerify as coordinator.</p>
          </div>
        </Panel>
      );

    case "request-check":
      return (
        <Panel>
          <div className="diagram-row">
            <Node actor="openverify" active />
            <div className="attr-stack">
              {step.detail.map((item) => (
                <div key={item} className="attr-chip">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <p className="screen-note">
            OpenVerify validates the request envelope before contacting the wallet.
          </p>
        </Panel>
      );

    case "wallet-approve":
      return (
        <Panel className="wallet-approve">
          <div className="phone-frame">
            <div className="phone-notch" />
            <p className="phone-kicker">OpenVerify Wallet</p>
            <h3>Approve age proof?</h3>
            <p>
              StreamHouse wants a proof of <strong>Age ≥ 18</strong>. Your date of
              birth stays in the wallet.
            </p>
            <div className="qr-block">
              <QrMark className="size-28" />
              <div>
                <div className="attr-chip">DIDComm</div>
                <div className="attr-chip">QR / Link</div>
              </div>
            </div>
          </div>
          <div className="diagram-col">
            <Node actor="openverify" />
            <FlowArrow label="request" />
            <Node actor="wallet" active />
            <FlowArrow label="user approval" />
            <Node actor="user" active />
          </div>
        </Panel>
      );

    case "id-capture":
      return (
        <Panel className="capture-screen">
          <div className="phone-frame">
            <p className="phone-kicker">Issuance · Step 1</p>
            <h3>Submit government-issued ID</h3>
            <div className="id-card" aria-hidden>
              <div className="id-photo" />
              <div className="id-lines">
                <span />
                <span />
                <span />
              </div>
            </div>
            <p>The wallet only needs DoB once to mint an ageOver18 credential.</p>
          </div>
          <div className="diagram-col">
            <Node actor="user" active />
            <FlowArrow />
            <Node actor="wallet" active />
          </div>
        </Panel>
      );

    case "selfie":
      return (
        <Panel className="capture-screen">
          <div className="phone-frame">
            <p className="phone-kicker">Issuance · Step 2</p>
            <h3>Submit selfie</h3>
            <div className="selfie-ring" aria-hidden>
              <div className="selfie-face" />
            </div>
            <p>Match the live selfie to the document holder.</p>
          </div>
          <div className="diagram-col">
            <Node actor="user" active />
            <FlowArrow />
            <Node actor="wallet" active />
          </div>
        </Panel>
      );

    case "idv":
      return (
        <Panel>
          <div className="diagram-row wrap">
            <Node actor="wallet" active />
            <FlowArrow label="ID + selfie" />
            <Node actor="idv" active />
            <FlowArrow label="result" />
            <Node actor="issuance" active />
          </div>
          <div className="callout">
            <strong>Identity Verification Service</strong>
            <p>
              Verifies submitted identities, then forwards authenticated results to
              OpenVerify Issuance.
            </p>
          </div>
        </Panel>
      );

    case "credential":
      return (
        <Panel>
          <div className="diagram-row">
            <Node actor="issuance" active />
            <div className="cred-card">
              <p className="phone-kicker">Credential payload</p>
              <div className="cred-row">
                <span>User DoB from gov. ID</span>
                <span className="muted">checked once</span>
              </div>
              <div className="cred-row highlight">
                <span>ageOver18</span>
                <strong>1</strong>
              </div>
            </div>
          </div>
          <p className="screen-note">
            Issuance extracts DoB, checks age once, and produces the reusable
            ageOver18 attribute.
          </p>
        </Panel>
      );

    case "offer":
      return (
        <Panel>
          <div className="diagram-row wrap">
            <Node actor="openverify" active />
            <div className="mini-stack">
              <div className="attr-chip">Credential Offer</div>
              <div className="attr-chip">Schema / CredDef / Revocation</div>
            </div>
            <FlowArrow label="DIDComm" />
            <Node actor="wallet" active />
          </div>
          <div className="offer-steps">
            <div>
              <span>1</span>
              Offer + registry metadata
            </div>
            <div>
              <span>2</span>
              Wallet adds Link Secret → Request
            </div>
            <div>
              <span>3</span>
              Signed credential stored in wallet
            </div>
          </div>
        </Panel>
      );

    case "proof":
      return (
        <Panel>
          <div className="diagram-row wrap">
            <Node actor="openverify" active />
            <FlowArrow label="Presentation Request" />
            <Node actor="wallet" active />
            <FlowArrow label="ZKP via DIDComm" />
            <div className="zkp-badge">ZKP</div>
          </div>
          <div className="callout">
            <strong>Selective disclosure</strong>
            <p>
              Wallet proves Age ≥ 18 against the session challenge without revealing
              the underlying date of birth.
            </p>
          </div>
        </Panel>
      );

    case "registry":
      return (
        <Panel>
          <div className="diagram-row">
            <Node actor="openverify" active />
            <div className="attr-stack">
              <div className="attr-chip">Revocation Info</div>
              <div className="attr-chip">Credential Definition info</div>
              <div className="attr-chip">Issuer Id</div>
            </div>
            <FlowArrow />
            <Node actor="registry" active />
          </div>
          <p className="screen-note">
            Proof attributes are checked, including whether the issuer is trusted.
          </p>
        </Panel>
      );

    case "verifiers":
      return (
        <Panel>
          <div className="diagram-row">
            <Node actor="openverify" active />
            <div className="attr-stack">
              <div className="attr-chip">Issuer Trust</div>
              <div className="attr-chip">Proof Claim</div>
              <div className="attr-chip">Credential Validity</div>
            </div>
            <FlowArrow label="coordinate" />
            <Node actor="verifiers" active />
          </div>
          <p className="screen-note">
            OpenVerify contacts independent verifiers, then makes the decision.
          </p>
        </Panel>
      );

    case "decision":
      return (
        <Panel>
          <div className="diagram-row">
            <Node actor="openverify" active />
            <FlowArrow label="HTTPS / TLS" />
            <Node actor="platform" active />
          </div>
          <div className="callout success">
            <strong>Verification decision</strong>
            <p>Platform receives a boolean-style result — not the raw identity.</p>
          </div>
        </Panel>
      );

    case "granted":
      return (
        <Panel className="gate-screen granted">
          <div className="gate-hero">
            <div className="gate-lock success" aria-hidden>
              ✓
            </div>
            <h3>Verified — enjoy the premiere</h3>
            <p>
              StreamHouse unlocked the age-restricted page. Your wallet still holds
              the ageOver18 credential for future proofs.
            </p>
            <div className="gate-meta">
              <Badge>Verified</Badge>
              <Badge variant="secondary">Age ≥ 18</Badge>
            </div>
          </div>
          <div className="gate-side">
            <Node actor="platform" active />
            <FlowArrow label="final result" />
            <Node actor="user" active />
          </div>
        </Panel>
      );
  }
}
