"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ACTOR_META, PHASES, STEPS, type PhaseId } from "@/lib/steps";
import { StepScreen } from "./screens";
import { ActorGlyph } from "./icons";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

export function PrototypeApp() {
  const [index, setIndex] = useState(0);
  const [entered, setEntered] = useState(false);
  const [, startTransition] = useTransition();
  const step = STEPS[index];
  const progress = ((index + 1) / STEPS.length) * 100;

  const phaseSteps = useMemo(
    () => STEPS.filter((s) => s.phase === step.phase),
    [step.phase],
  );
  const phaseIndex = phaseSteps.findIndex((s) => s.id === step.id);

  useEffect(() => {
    setEntered(false);
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, [index]);

  function go(next: number) {
    startTransition(() => {
      setIndex(Math.max(0, Math.min(STEPS.length - 1, next)));
    });
  }

  function jumpPhase(phase: PhaseId) {
    const first = STEPS.findIndex((s) => s.phase === phase);
    if (first >= 0) go(first);
  }

  const isLast = index === STEPS.length - 1;

  return (
    <div className="ov-shell">
      <header className="ov-header">
        <div className="ov-brand">
          <div className="ov-mark" aria-hidden>
            <ActorGlyph actor="openverify" />
          </div>
          <div>
            <p className="ov-brand-name">OpenVerify</p>
            <p className="ov-brand-sub">Age verification prototype</p>
          </div>
        </div>
        <nav className="ov-phases" aria-label="Protocol phases">
          {([1, 2, 3] as PhaseId[]).map((phase) => {
            const meta = PHASES[phase];
            const active = step.phase === phase;
            return (
              <button
                key={phase}
                type="button"
                className={`ov-phase-btn ${active ? "is-active" : ""}`}
                onClick={() => jumpPhase(phase)}
              >
                <span>{meta.label}</span>
                <strong>{meta.title}</strong>
              </button>
            );
          })}
        </nav>
      </header>

      <section className="ov-hero">
        <div className="ov-hero-copy">
          <p className="ov-eyebrow">
            {PHASES[step.phase].label} · Step {phaseIndex + 1} of{" "}
            {phaseSteps.length}
          </p>
          <h1>{step.title}</h1>
          <p className="ov-lede">{step.summary}</p>
          <ul className="ov-detail">
            {step.detail.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="ov-actors" aria-label="Actors in this step">
            {step.actors.map((actor) => (
              <span key={actor} className={`ov-actor-pill ${ACTOR_META[actor].tone}`}>
                <span className="size-4 shrink-0">
                  <ActorGlyph actor={actor} />
                </span>
                {ACTOR_META[actor].label}
              </span>
            ))}
          </div>
        </div>

        <div className={`ov-stage ${entered ? "is-in" : ""}`}>
          <StepScreen step={step} />
        </div>
      </section>

      <footer className="ov-footer">
        <div className="ov-progress-wrap">
          <div className="ov-progress-meta">
            <span>
              Slide {index + 1} / {STEPS.length}
            </span>
            <span>{PHASES[step.phase].blurb}</span>
          </div>
          <Progress value={progress} className="ov-progress" />
        </div>
        <div className="ov-controls">
          <Button
            variant="outline"
            size="lg"
            onClick={() => go(index - 1)}
            disabled={index === 0}
          >
            <ChevronLeft data-icon="inline-start" />
            Back
          </Button>
          <Button
            variant="ghost"
            size="lg"
            onClick={() => go(0)}
            aria-label="Restart prototype"
          >
            <RotateCcw data-icon="inline-start" />
            Restart
          </Button>
          <Button size="lg" onClick={() => (isLast ? go(0) : go(index + 1))}>
            {step.actionLabel}
            {!isLast ? <ChevronRight data-icon="inline-end" /> : null}
          </Button>
        </div>
      </footer>
    </div>
  );
}
