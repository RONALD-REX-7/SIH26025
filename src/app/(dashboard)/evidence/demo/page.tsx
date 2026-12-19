import React from 'react';
import { EvidenceOscillogram } from '@/components/evidence/evidence-oscillogram';

export default function EvidenceDemoPage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
        <h2 className="text-lg font-bold text-[#173B57]">
          Deterministic Laptop Simulation Engine (No Hardware Attached)
        </h2>
        <p className="text-xs text-[#52606D] mt-1">
          Powered by Mulberry32 PRNG (seed: 26025). Every waveform below is{' '}
          <strong>SIMULATED</strong> for repeatable evaluation of false-alarm rejection
          and persistence-based anomaly escalation.
        </p>
      </div>
      <EvidenceOscillogram />
    </div>
  );
}
