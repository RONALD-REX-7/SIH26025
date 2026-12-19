import React from 'react';
import { EvidenceStatusBadge } from '@/components/evidence/evidence-status-badge';

const MATURITY_STAGES = [
  {
    stage: '1. Laptop / Software Demonstration',
    status: 'SIMULATED' as const,
    detail:
      'Algorithms, deterministic Mulberry32 oscillogram, Next.js command dashboard, GIS layers, and Vitest suite running on desktop/cloud.',
  },
  {
    stage: '2. Bench Prototype',
    status: 'MEASURED' as const,
    detail:
      'Isolated ESP32-S3, MEMS tilt, and ADC bench tests (owner-reported; raw instrument logs pending archival).',
  },
  {
    stage: '3. Controlled Validation',
    status: 'PROPOSED' as const,
    detail:
      'Multi-node cluster testing over undulating terrain with controlled loading and thermal cycling (5°C–48°C).',
  },
  {
    stage: '4. Future Field Deployment',
    status: 'NOT-YET-MEASURED' as const,
    detail:
      'Requires formal CIMFR / DGMS Ex ia intrinsic safety certification and colliery operator approval under CMR 2017 Reg 181.',
  },
];

export default function EvidenceSystemPage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5 space-y-3">
        <h2 className="text-lg font-bold text-[#173B57]">
          End-to-End System Architecture &amp; Maturity Boundaries
        </h2>
        <p className="text-sm text-[#1D2933] leading-relaxed">
          SIH26025 combines <strong>surface-placed autonomous sensing nodes</strong> above
          active coal extraction panels with edge anomaly detection, sub-GHz IN865 LoRa
          telemetry, and a statutory operations dashboard. Placing nodes on the surface
          avoids the 10–20 dB/m underground tunnel RF attenuation limit documented in
          peer-reviewed literature (<code>EV-COM-03</code>).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {[
            {
              title: '1. Sensing Layer',
              body: 'Dual-axis MEMS inclinometer, resistive/strain bridge with 24-bit sigma-delta ADC (ADS1256 / ADS1220), and vibration/geophone channel.',
            },
            {
              title: '2. Edge Compute',
              body: 'ESP32-S3 dual-core MCU running digital filtering and quantized TinyML anomaly detection as decision support.',
            },
            {
              title: '3. Backhaul Telemetry',
              body: 'SX1262 LoRa in India WPC de-licensed 865–867 MHz band (GSR 564(E)) forwarding packets to gateway & HTTPS ingestion API.',
            },
            {
              title: '4. Operations & GIS',
              body: 'MineGuard dashboard with 5-state risk engine, spatial correlation, Web Audio alarm, audit trail, and Form IV workflows.',
            },
          ].map((block) => (
            <div
              key={block.title}
              className="p-3.5 border border-[#D7DEDC] bg-[#F8FAF9] rounded-sm"
            >
              <h3 className="text-sm font-bold text-[#173B57] mb-1">
                {block.title}
              </h3>
              <p className="text-xs text-[#52606D] leading-relaxed">
                {block.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-[#D7DEDC] bg-[#F8FAF9]">
          <h2 className="text-base font-bold text-[#173B57]">
            Four-Level Prototype Maturity Distinction
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-industrial">
            <thead>
              <tr>
                <th>Maturity Stage</th>
                <th>Evidence Label</th>
                <th>Scope &amp; Boundaries</th>
              </tr>
            </thead>
            <tbody>
              {MATURITY_STAGES.map((m) => (
                <tr key={m.stage}>
                  <td className="font-semibold text-[#173B57] whitespace-nowrap">
                    {m.stage}
                  </td>
                  <td>
                    <EvidenceStatusBadge status={m.status} />
                  </td>
                  <td className="text-xs text-[#52606D]">{m.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
