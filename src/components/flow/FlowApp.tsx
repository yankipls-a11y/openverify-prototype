"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { FLOW, nextIndex, stepIndex, type FlowStepId } from "@/lib/flow";
import { GuideRail } from "./GuideRail";
import {
  DoneSurface,
  IntroSurface,
  IssuerSurface,
  PlatformSurface,
  VerifierSurface,
  WalletSurface,
} from "./surfaces";
import { ActorGlyph } from "@/components/prototype/icons";

const VERIFY_CHECKS = [
  "Issuer listed in signed trust registry",
  "Issuer keys loaded from did:prism",
  "Revocation status current on did:prism",
  "ageOver18 >= 1 predicate holds",
  "validUntil not expired",
  "Nonce unused - remembered until expiry",
];

const PHASE_LABEL: Record<1 | 2 | 3, string> = {
  1: "Gate",
  2: "Issuance",
  3: "Presentation",
};

export function FlowApp() {
  const [index, setIndex] = useState(0);
  const [hasCredential, setHasCredential] = useState(false);
  const [busy, setBusy] = useState(false);
  const [issuingProgress, setIssuingProgress] = useState(0);
  const [checkProgress, setCheckProgress] = useState(0);
  const [visibleChecks, setVisibleChecks] = useState<string[]>([]);
  const [, startTransition] = useTransition();
  const step = FLOW[index];

  const visibleSteps = useMemo(
    () => FLOW.filter((s) => !(hasCredential && s.newUserOnly)),
    [hasCredential],
  );
  const visiblePos = Math.max(
    0,
    visibleSteps.findIndex((s) => s.id === step.id),
  );

  useEffect(() => {
    setVisibleChecks([]);
    if (step.id !== "verifying") return;
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setVisibleChecks(VERIFY_CHECKS.slice(0, i));
      if (i >= VERIFY_CHECKS.length) window.clearInterval(timer);
    }, 380);
    return () => window.clearInterval(timer);
  }, [step.id]);

  useEffect(() => {
    if (step.id !== "issuing") {
      setIssuingProgress(0);
      return;
    }
    setIssuingProgress(8);
    const timer = window.setInterval(() => {
      setIssuingProgress((value) => {
        if (value >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return value + 7;
      });
    }, 200);
    return () => window.clearInterval(timer);
  }, [step.id]);

  useEffect(() => {
    if (step.id !== "device-checks") {
      setCheckProgress(0);
      return;
    }
    setCheckProgress(10);
    const timer = window.setInterval(() => {
      setCheckProgress((value) => {
        if (value >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return value + 10;
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [step.id]);

  function goTo(next: number) {
    startTransition(() => {
      setIndex(Math.max(0, Math.min(FLOW.length - 1, next)));
    });
  }

  function goForward() {
    if (step.id === "credential-ready") {
      setHasCredential(true);
    }
    if (step.id === "unlocked") {
      setHasCredential(false);
      goTo(0);
      return;
    }

    // Returning user leaving the age gate skips issuance (section 6.3).
    if (step.id === "age-gate" && hasCredential) {
      goTo(stepIndex("ask-again"));
      return;
    }

    const pauseIds: FlowStepId[] = [
      "device-checks",
      "issuing",
      "presenting",
      "verifying",
      "check-verifier",
    ];
    if (!pauseIds.includes(step.id)) {
      goTo(nextIndex(index, hasCredential, 1));
      return;
    }

    setBusy(true);
    const wait =
      step.id === "issuing"
        ? Math.max(500, 2400 - issuingProgress * 16)
        : step.id === "device-checks"
          ? Math.max(400, 1600 - checkProgress * 10)
          : step.id === "verifying"
            ? 1700
            : 900;
    window.setTimeout(() => {
      setBusy(false);
      goTo(nextIndex(index, hasCredential, 1));
    }, wait);
  }

  function secondary() {
    if (step.id === "unlocked") {
      // Returning-user path: keep credential, jump to catalog.
      setHasCredential(true);
      goTo(stepIndex("browse"));
    }
  }

  function restart() {
    setHasCredential(false);
    goTo(0);
  }

  const phaseComplete = (phase: 1 | 2 | 3) => {
    if (phase === 2 && hasCredential && step.phase === 3) return true;
    return step.phase > phase;
  };

  return (
    <div className="flow-shell">
      <header className="flow-topbar">
        <div className="flow-brand">
          <div className="flow-mark" aria-hidden>
            <ActorGlyph actor="openverify" />
          </div>
          <div>
            <p className="flow-brand-name">OpenVerify</p>
            <p className="flow-brand-sub">
              Prototype version 2 - report section 6.2 / section 6.3
              {hasCredential ? " - returning user" : ""}
            </p>
          </div>
        </div>
        <ol className="flow-phase-track" aria-label="Protocol phases">
          {([1, 2, 3] as const).map((phase) => (
            <li
              key={phase}
              className={
                step.phase === phase
                  ? "is-active"
                  : phaseComplete(phase)
                    ? "is-done"
                    : ""
              }
            >
              <span>{phase}</span>
              {PHASE_LABEL[phase]}
            </li>
          ))}
        </ol>
      </header>

      <div className="flow-layout">
        <GuideRail
          step={step}
          index={visiblePos}
          total={visibleSteps.length}
          busy={busy}
          onPrimary={goForward}
          onSecondary={step.secondaryLabel ? secondary : undefined}
          onRestart={restart}
        />

        <main className="flow-stage" key={step.id}>
          {step.surface === "intro" ? <IntroSurface /> : null}
          {step.surface === "platform" ? (
            <PlatformSurface
              stepId={step.id}
              hasCredential={hasCredential}
              onSelectTitle={
                step.id === "browse" || step.id === "ask-again"
                  ? goForward
                  : undefined
              }
            />
          ) : null}
          {step.surface === "wallet" ? (
            <WalletSurface
              stepId={step.id}
              checkProgress={checkProgress}
              issuingProgress={issuingProgress}
            />
          ) : null}
          {step.surface === "issuer" ? (
            <IssuerSurface issuingProgress={issuingProgress} />
          ) : null}
          {step.surface === "verifier" ? (
            <VerifierSurface checks={visibleChecks} />
          ) : null}
          {step.surface === "done" ? (
            <DoneSurface hasCredential={hasCredential} />
          ) : null}
        </main>
      </div>
    </div>
  );
}
