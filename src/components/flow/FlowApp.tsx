"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { FLOW, type FlowStepId } from "@/lib/flow";
import { GuideRail } from "./GuideRail";
import {
  DoneSurface,
  IntroSurface,
  OpenVerifySurface,
  PlatformSurface,
  WalletSurface,
} from "./surfaces";
import { ActorGlyph } from "@/components/prototype/icons";

const HANDOFF_CHECKS = [
  "Validated platform_id",
  "Validated Age ≥ 18 claim",
  "Bound user_reference",
  "Prepared DIDComm / QR handoff",
];

const VERIFY_CHECKS = [
  "Received wallet ZKP",
  "Checked revocation info",
  "Matched credential definition",
  "Confirmed issuer in Trust Registry",
  "Independent verifiers agree",
  "Decision ready for StreamHouse",
];

export function FlowApp() {
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [issuingProgress, setIssuingProgress] = useState(0);
  const [visibleChecks, setVisibleChecks] = useState<string[]>([]);
  const [, startTransition] = useTransition();
  const step = FLOW[index];

  const checks = useMemo(() => {
    if (step.id === "handoff") return HANDOFF_CHECKS;
    if (step.id === "verifying") return VERIFY_CHECKS;
    return [];
  }, [step.id]);

  useEffect(() => {
    setVisibleChecks([]);
    if (checks.length === 0) return;
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setVisibleChecks(checks.slice(0, i));
      if (i >= checks.length) window.clearInterval(timer);
    }, 420);
    return () => window.clearInterval(timer);
  }, [checks]);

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
        return value + 8;
      });
    }, 220);
    return () => window.clearInterval(timer);
  }, [step.id]);

  function goTo(nextIndex: number) {
    startTransition(() => {
      setIndex(Math.max(0, Math.min(FLOW.length - 1, nextIndex)));
    });
  }

  function advance() {
    if (step.id === "unlocked") {
      goTo(0);
      return;
    }

    const needsPause =
      step.id === "issuing" ||
      step.id === "handoff" ||
      step.id === "verifying" ||
      step.id === "presenting";

    if (!needsPause) {
      goTo(index + 1);
      return;
    }

    setBusy(true);
    const wait =
      step.id === "issuing"
        ? Math.max(400, 2600 - issuingProgress * 18)
        : step.id === "verifying"
          ? 1600
          : 1100;
    window.setTimeout(() => {
      setBusy(false);
      goTo(index + 1);
    }, wait);
  }

  function secondary() {
    if (step.id === "unlocked") {
      const browse = FLOW.findIndex((s) => s.id === "browse");
      goTo(browse);
    }
  }

  return (
    <div className="flow-shell">
      <header className="flow-topbar">
        <div className="flow-brand">
          <div className="flow-mark" aria-hidden>
            <ActorGlyph actor="openverify" />
          </div>
          <div>
            <p className="flow-brand-name">OpenVerify</p>
            <p className="flow-brand-sub">Guided user-flow prototype</p>
          </div>
        </div>
        <ol className="flow-phase-track" aria-label="Protocol phases">
          {[1, 2, 3].map((phase) => (
            <li
              key={phase}
              className={
                step.phase === phase
                  ? "is-active"
                  : step.phase > phase
                    ? "is-done"
                    : ""
              }
            >
              <span>{phase}</span>
              {phase === 1 ? "Request" : phase === 2 ? "Issuance" : "Presentation"}
            </li>
          ))}
        </ol>
      </header>

      <div className="flow-layout">
        <GuideRail
          step={step}
          index={index}
          busy={busy}
          onPrimary={advance}
          onSecondary={step.secondaryLabel ? secondary : undefined}
          onRestart={() => goTo(0)}
        />

        <main className="flow-stage" key={step.id}>
          {step.surface === "intro" ? <IntroSurface /> : null}
          {step.surface === "platform" ? (
            <PlatformSurface
              stepId={step.id as FlowStepId}
              onSelectTitle={step.id === "browse" ? advance : undefined}
            />
          ) : null}
          {step.surface === "openverify" ? (
            <OpenVerifySurface
              stepId={step.id as FlowStepId}
              checks={visibleChecks}
            />
          ) : null}
          {step.surface === "wallet" ? (
            <WalletSurface
              stepId={step.id as FlowStepId}
              issuingProgress={issuingProgress}
            />
          ) : null}
          {step.surface === "done" ? <DoneSurface /> : null}
        </main>
      </div>
    </div>
  );
}
