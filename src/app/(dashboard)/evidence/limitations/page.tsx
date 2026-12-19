import React from 'react';
import { EvidenceStatusBadge } from '@/components/evidence/evidence-status-badge';

const LIMITATIONS = [
  { id: 'LIM-01', area: 'Audit Issue 1: False Precision', status: 'NOT-YET-MEASURED' as const, detail: 'ADS1256 datasheet resolution (0.3 µV) degrades sharply under 3.3/6.6 kV mine EMI; sub-millimeter crack detection is not claimed without field SNR logs.' },
  { id: 'LIM-02', area: 'Audit Issue 2: Intrinsic Safety', status: 'NOT-YET-MEASURED' as const, detail: 'Prototype uses commercial modules and holds zero Ex ia / Ex ib or DGMS CMR 2017 Reg 181 certification. Galvanic isolators replace Zener barriers in the proposed field design.' },
  { id: 'LIM-03', area: 'Audit Issue 3: AI Overclaiming', status: 'SIMULATED' as const, detail: 'AI is strictly anomaly detection / decision support, not deterministic prediction of roof fall or mine collapse.' },
  { id: 'LIM-04', area: 'Audit Issue 4: Network Latency', status: 'NOT-YET-MEASURED' as const, detail: '4.12 ms applies strictly to on-node TinyML compute. End-to-end multi-hop LoRa mesh latency (seconds to minutes) is not yet field measured.' },
  { id: 'LIM-05', area: 'Raw Instrument Logs', status: 'MEASURED' as const, detail: 'Bench figures (tilt, displacement, sleep current, LoRa LOS) are owner-reported Tier 7 readings; raw CSV/scope captures are pending archival.' },
  { id: 'LIM-06', area: 'Underground RF Propagation', status: 'LITERATURE-BACKED' as const, detail: '10–20 dB/m attenuation precludes direct underground LoRa links; architecture uses surface-mounted mesh nodes above panels.' },
  { id: 'LIM-07', area: 'Thermal Drift (5°C–48°C)', status: 'PROPOSED' as const, detail: 'Bench tilt testing occurred at steady 24°C ambient. Full Indian summer/winter compensation remains unverified.' },
  { id: 'LIM-08', area: 'Solar Panel Dust Soiling', status: 'SIMULATED' as const, detail: 'Daily energy surplus model assumes clean solar glass; active coal dust deposition requires periodic cleaning schedules.' },
  { id: 'LIM-09', area: 'Training Data Coverage', status: 'NOT-YET-MEASURED' as const, detail: 'No public labeled high-frequency collapse ground-truth dataset exists for Indian coal basins; synthetic trajectories are used.' },
  { id: 'LIM-10', area: 'Industrialization Cost Gap', status: 'LITERATURE-BACKED' as const, detail: '₹4,850 prototype BOM excludes CIMFR testing fees, flameproof/IS potting, ruggedized mounting, and field installation labor.' },
];

export default function EvidenceLimitationsPage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FDF0ED] border border-[#ECC3BD] rounded-sm p-4">
        <h2 className="text-lg font-bold text-[#B42318]">
          Master Engineering Limitations &amp; Audit Compliance Ledger
        </h2>
        <p className="text-xs text-[#1D2933] mt-1">
          Every constraint flagged in <code>Audit-of-Problematic-Claims.txt</code> is
          treated as a binding credibility rule across both MineGuard and this integrated Evidence Hub.
        </p>
      </div>

      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-industrial">
            <thead>
              <tr>
                <th>ID</th>
                <th>Constraint Area</th>
                <th>Status</th>
                <th>Engineering Disclosure</th>
              </tr>
            </thead>
            <tbody>
              {LIMITATIONS.map((lim) => (
                <tr key={lim.id}>
                  <td className="font-mono-tech font-bold text-[#173B57] whitespace-nowrap">{lim.id}</td>
                  <td className="font-semibold text-[#1D2933] whitespace-nowrap">{lim.area}</td>
                  <td><EvidenceStatusBadge status={lim.status} /></td>
                  <td className="text-xs text-[#52606D]">{lim.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
