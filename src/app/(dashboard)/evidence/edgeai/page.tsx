import React from 'react';
import { EvidenceStatusBadge } from '@/components/evidence/evidence-status-badge';

const PIPELINE_STAGES = [
  '1. Raw sensor sampling (tilt, displacement, vibration)',
  '2. 2nd-order Butterworth 10 Hz low-pass filtering (50 Hz EMI suppression)',
  '3. Window framing (128-sample sliding buffer)',
  '4. Feature extraction (RMS, gradient, variance, spectral energy)',
  '5. Quantized INT8 Edge TinyML inference (anomaly score 0.0–1.0)',
  '6. Persistence & multi-channel gating (rejects transient single-channel spikes)',
  '7. Priority alarm packet dispatch when score persistently exceeds 0.65',
];

export default function EvidenceEdgeAIPage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#173B57]">
            Edge AI &amp; Anomaly Detection Positioning
          </h2>
          <EvidenceStatusBadge status="SIMULATED" />
        </div>
        <p className="text-sm text-[#1D2933] leading-relaxed">
          Per <code>Audit-of-Problematic-Claims.txt</code> (Issue 3), the AI subsystem is
          positioned strictly as <strong>anomaly detection and decision support</strong> —
          not deterministic prediction of mine collapse. It{' '}
          <em>flags high-risk anomalies when measurements persistently deviate from baselines</em>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
          <div className="text-xs text-[#52606D] uppercase font-semibold">
            On-Node Inference Latency
          </div>
          <div className="font-title text-2xl font-bold text-[#173B57] mt-1">
            4.12 ms
          </div>
          <div className="mt-2">
            <EvidenceStatusBadge status="MEASURED" />
          </div>
          <p className="text-[11px] text-[#52606D] mt-2">
            Compute execution only on ESP32-S3 (Tier 7 owner-reported bench reading; excludes network delay).
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
          <div className="text-xs text-[#52606D] uppercase font-semibold">
            Quantized Memory Footprint
          </div>
          <div className="font-title text-2xl font-bold text-[#173B57] mt-1">
            184 kB
          </div>
          <div className="mt-2">
            <EvidenceStatusBadge status="MEASURED" />
          </div>
          <p className="text-[11px] text-[#52606D] mt-2">
            ~36% of ESP32-S3 internal 512 kB SRAM (linker-map report; raw CI artifact pending).
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
          <div className="text-xs text-[#52606D] uppercase font-semibold">
            Transient False-Alarm Rejection
          </div>
          <div className="font-title text-2xl font-bold text-[#7E5500] mt-1">
            96.8%
          </div>
          <div className="mt-2">
            <EvidenceStatusBadge status="SIMULATED" />
          </div>
          <p className="text-[11px] text-[#52606D] mt-2">
            1,000 synthetic Monte-Carlo runs. Real Indian coalfield acoustic profiles remain not yet measured.
          </p>
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5">
        <h3 className="text-base font-bold text-[#173B57] mb-3">
          7-Stage On-Node Processing Pipeline
        </h3>
        <ol className="space-y-2 text-sm text-[#1D2933]">
          {PIPELINE_STAGES.map((stage) => (
            <li
              key={stage}
              className="p-2.5 bg-[#F8FAF9] border border-[#D7DEDC] rounded-sm text-xs"
            >
              {stage}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
