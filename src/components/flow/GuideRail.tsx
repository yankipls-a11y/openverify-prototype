"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { FlowStep } from "@/lib/flow";
import { ChevronRight, RotateCcw } from "lucide-react";

export function GuideRail({
  step,
  index,
  total,
  busy,
  onPrimary,
  onSecondary,
  onRestart,
}: {
  step: FlowStep;
  index: number;
  total: number;
  busy?: boolean;
  onPrimary: () => void;
  onSecondary?: () => void;
  onRestart: () => void;
}) {
  const progress = ((index + 1) / total) * 100;
  const phaseLabel =
    step.phase === 0
      ? "Orientation"
      : step.phase === 1
        ? "Phase 1 - Gate"
        : step.phase === 2
          ? "Phase 2 - Issuance"
          : "Phase 3 - Presentation";

  return (
    <aside className="guide-rail">
      <div className="guide-rail-top">
        <p className="guide-kicker">{phaseLabel}</p>
        <h2>{step.guideTitle}</h2>
        <p className="guide-body">{step.guideBody}</p>
        {step.tip ? <div className="guide-tip">{step.tip}</div> : null}
      </div>

      <div className="guide-rail-bottom">
        <div className="guide-progress-meta">
          <span>
            Step {index + 1} of {total}
          </span>
          <button type="button" className="guide-restart" onClick={onRestart}>
            <RotateCcw className="size-3.5" />
            Restart
          </button>
        </div>
        <Progress value={progress} className="h-1.5" />
        <div className="guide-actions">
          {step.secondaryLabel && onSecondary ? (
            <Button
              variant="outline"
              size="lg"
              onClick={onSecondary}
              disabled={busy}
            >
              {step.secondaryLabel}
            </Button>
          ) : null}
          <Button size="lg" onClick={onPrimary} disabled={busy}>
            {busy ? "Working..." : step.primaryLabel}
            {!busy ? <ChevronRight data-icon="inline-end" /> : null}
          </Button>
        </div>
      </div>
    </aside>
  );
}
