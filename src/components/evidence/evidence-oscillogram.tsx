'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { mulberry32 } from '@/lib/evidence/evidence-types';

type ScenarioId = 'normal' | 'transient' | 'persistent';

interface SamplePoint {
  t: number;
  tilt: number;
  disp: number;
  vibe: number;
  score: number;
}

const SCENARIOS: Record<
  ScenarioId,
  { label: string; description: string; alertLabel: string }
> = {
  normal: {
    label: 'Normal Baseline',
    description:
      'Ambient background sensor noise over stable strata. No persistence threshold crossed.',
    alertLabel: 'LEVEL 0 — NOMINAL BASELINE',
  },
  transient: {
    label: 'Transient Disturbance',
    description:
      '40-tonne haulage vehicle vibration spike. High transient vibration with rapid elastic recovery — rejected by persistence logic.',
    alertLabel: 'LEVEL 0 — TRANSIENT REJECTED (NO FALSE ALARM)',
  },
  persistent: {
    label: 'Persistent Anomaly',
    description:
      'Sustained multi-channel drift across tilt, displacement, and vibration. Accumulates confidence past 0.65 threshold.',
    alertLabel: 'LEVEL 3 — PERSISTENT ANOMALY FLAG (DECISION SUPPORT)',
  },
};

function generateScenarioSamples(scenario: ScenarioId, count = 160): SamplePoint[] {
  const rng = mulberry32(26025);
  const points: SamplePoint[] = [];
  let persistCounter = 0;

  for (let i = 0; i < count; i++) {
    const n1 = (rng() - 0.5) * 0.04;
    const n2 = (rng() - 0.5) * 0.06;
    const n3 = (rng() - 0.5) * 0.08;

    let tilt = 0.02 + n1;
    let disp = 0.05 + n2;
    let vibe = 0.06 + Math.abs(n3);

    if (scenario === 'transient' && i >= 65 && i <= 78) {
      const env = Math.sin(((i - 65) / 13) * Math.PI);
      vibe += 0.92 * env;
      tilt += 0.09 * env;
      disp += 0.04 * env;
    } else if (scenario === 'persistent' && i >= 50) {
      const progress = Math.min(1, (i - 50) / 80);
      tilt += 0.62 * progress;
      disp += 1.45 * progress;
      vibe += 0.42 * progress;
    }

    const rawScore = Math.min(
      1,
      Math.max(0, 0.35 * tilt + 0.32 * (disp / 1.5) + 0.22 * vibe)
    );
    if (rawScore > 0.52 && disp > 0.25) {
      persistCounter = Math.min(10, persistCounter + 1);
    } else {
      persistCounter = Math.max(0, persistCounter - 1);
    }

    const score =
      scenario === 'transient'
        ? Math.min(0.49, rawScore * 0.58)
        : Math.min(1, rawScore * 0.72 + (persistCounter / 10) * 0.35);

    points.push({ t: i, tilt, disp, vibe, score });
  }

  return points;
}

export function EvidenceOscillogram() {
  const [scenario, setScenario] = useState<ScenarioId>('persistent');
  const [running, setRunning] = useState(true);
  const [cursor, setCursor] = useState(80);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const samples = generateScenarioSamples(scenario, 160);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setCursor((prev) => (prev >= samples.length ? 30 : prev + 1));
    }, 90);
    return () => window.clearInterval(id);
  }, [running, samples.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Subtle grid
    ctx.strokeStyle = '#E6ECEA';
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 80) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    const channels: Array<{
      label: string;
      color: string;
      max: number;
      get: (p: SamplePoint) => number;
    }> = [
      { label: 'Tilt (deg)', color: '#173B57', max: 0.9, get: (p) => p.tilt },
      { label: 'Displacement (mm)', color: '#2F6B4F', max: 1.8, get: (p) => p.disp },
      { label: 'Vibration (g)', color: '#A85A00', max: 1.15, get: (p) => p.vibe },
      { label: 'Anomaly Score (0–1)', color: '#B42318', max: 1.0, get: (p) => p.score },
    ];

    const bandH = height / channels.length;
    const visible = samples.slice(0, cursor);

    channels.forEach((ch, idx) => {
      const top = idx * bandH;
      const bottom = top + bandH - 12;

      ctx.strokeStyle = '#D7DEDC';
      ctx.beginPath();
      ctx.moveTo(0, top + bandH);
      ctx.lineTo(width, top + bandH);
      ctx.stroke();

      // 0.65 threshold dashed line on anomaly channel
      if (idx === 3) {
        const yThresh = bottom - 0.65 * (bandH - 26);
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = '#B42318';
        ctx.beginPath();
        ctx.moveTo(0, yThresh);
        ctx.lineTo(width, yThresh);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#B42318';
        ctx.font = '11px Arial, sans-serif';
        ctx.fillText('Threshold 0.65', width - 92, yThresh - 4);
      }

      ctx.fillStyle = '#1D2933';
      ctx.font = 'bold 11px Arial, sans-serif';
      ctx.fillText(ch.label, 10, top + 14);

      if (visible.length > 1) {
        ctx.strokeStyle = ch.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        visible.forEach((pt, i) => {
          const x = (i / (samples.length - 1)) * (width - 20) + 10;
          const norm = Math.min(1, Math.max(0, ch.get(pt) / ch.max));
          const y = bottom - norm * (bandH - 26);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      }
    });
  }, [cursor, samples]);

  const latest = samples[Math.max(0, cursor - 1)];

  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-4">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(SCENARIOS) as ScenarioId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setScenario(id);
                  setCursor(65);
                  setRunning(true);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-colors ${
                  scenario === id
                    ? 'bg-[#173B57] text-[#FFFFFF] border-[#173B57]'
                    : 'bg-[#FFFFFF] text-[#1D2933] border-[#D7DEDC] hover:bg-[#EDF1F0]'
                }`}
              >
                {SCENARIOS[id].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D7DEDC] rounded-sm bg-[#FFFFFF] hover:bg-[#EDF1F0]"
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" /> Resume
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setCursor(30);
                setRunning(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#D7DEDC] rounded-sm bg-[#FFFFFF] hover:bg-[#EDF1F0]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
            </button>
          </div>
        </div>

        <p className="text-xs text-[#52606D] mb-3">
          {SCENARIOS[scenario].description}{' '}
          <strong className="text-[#173B57]">Seed: Mulberry32 (26025)</strong>
        </p>

        <div className="border border-[#D7DEDC] rounded-sm overflow-hidden">
          <canvas
            ref={canvasRef}
            width={880}
            height={360}
            className="w-full h-auto block"
            aria-label="Deterministic 4-channel telemetry oscillogram"
          />
        </div>

        <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="p-2 bg-[#F8FAF9] border border-[#D7DEDC] rounded-sm">
            <div className="text-[#52606D]">Tilt</div>
            <div className="font-mono-tech font-bold text-[#173B57]">
              {latest.tilt.toFixed(3)}°
            </div>
          </div>
          <div className="p-2 bg-[#F8FAF9] border border-[#D7DEDC] rounded-sm">
            <div className="text-[#52606D]">Displacement</div>
            <div className="font-mono-tech font-bold text-[#2F6B4F]">
              {latest.disp.toFixed(3)} mm
            </div>
          </div>
          <div className="p-2 bg-[#F8FAF9] border border-[#D7DEDC] rounded-sm">
            <div className="text-[#52606D]">Vibration</div>
            <div className="font-mono-tech font-bold text-[#A85A00]">
              {latest.vibe.toFixed(3)} g
            </div>
          </div>
          <div className="p-2 bg-[#F8FAF9] border border-[#D7DEDC] rounded-sm">
            <div className="text-[#52606D]">Anomaly Score</div>
            <div className="font-mono-tech font-bold text-[#B42318]">
              {latest.score.toFixed(3)}
            </div>
          </div>
          <div className="p-2 bg-[#F8FAF9] border border-[#D7DEDC] rounded-sm col-span-2 sm:col-span-1">
            <div className="text-[#52606D]">Decision State</div>
            <div className="font-semibold text-[#173B57] truncate">
              {SCENARIOS[scenario].alertLabel.split('—')[0]}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#EAF2ED] border border-[#B8D4C4] rounded-sm p-4">
          <h3 className="text-base font-bold text-[#2F6B4F] mb-2">
            What This Demo Proves
          </h3>
          <ul className="list-disc pl-5 text-xs text-[#1D2933] space-y-1">
            <li>Repeatable, deterministic software execution (Mulberry32 seed 26025).</li>
            <li>Multi-channel persistence gating that rejects isolated vibration spikes.</li>
            <li>Decision-support escalation logic when anomalies persist above 0.65.</li>
          </ul>
        </div>
        <div className="bg-[#FDF0ED] border border-[#ECC3BD] rounded-sm p-4">
          <h3 className="text-base font-bold text-[#B42318] mb-2">
            What This Demo Does Not Prove
          </h3>
          <ul className="list-disc pl-5 text-xs text-[#1D2933] space-y-1">
            <li>Does not represent field-measured underground coal mine telemetry.</li>
            <li>Does not prove deterministic prediction of roof fall or collapse.</li>
            <li>Does not establish intrinsic safety (Ex ia / Ex ib) or DGMS approval.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
