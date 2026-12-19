import React from 'react';
import { EvidenceStatusBadge } from '@/components/evidence/evidence-status-badge';

export default function EvidenceCommunicationPage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5 space-y-3">
        <h2 className="text-lg font-bold text-[#173B57]">
          Sub-GHz LoRa Communication &amp; Latency Separation
        </h2>
        <p className="text-sm text-[#1D2933] leading-relaxed">
          Per <code>Audit-of-Problematic-Claims.txt</code> (Issue 4), SIH26025 explicitly
          distinguishes <strong>on-node compute latency (4.12 ms)</strong> from{' '}
          <strong>end-to-end LoRa mesh delivery latency (seconds to minutes under duty cycling)</strong>.
        </p>
      </div>

      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-industrial">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Value</th>
                <th>Status</th>
                <th>Source / Caveat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-semibold">WPC License-Exempt Band</td>
                <td className="font-mono-tech">865–867 MHz / 1000 mW ERP</td>
                <td><EvidenceStatusBadge status="LITERATURE-BACKED" /></td>
                <td className="text-xs text-[#52606D]">
                  Ministry of Communications Gazette Notification GSR 564(E).
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Surface LoRa Range (LOS)</td>
                <td className="font-mono-tech">1.25 km (SF9, 14 dBm)</td>
                <td><EvidenceStatusBadge status="MEASURED" /></td>
                <td className="text-xs text-[#52606D]">
                  Open-ground bench check (Tier 7 owner-reported). Undulating spoil heaps not tested.
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Underground Tunnel Attenuation</td>
                <td className="font-mono-tech">10 to 20 dB/m</td>
                <td><EvidenceStatusBadge status="LITERATURE-BACKED" /></td>
                <td className="text-xs text-[#52606D]">
                  Boutin et al., MDPI Sensors 2021. Justifies surface-first mesh deployment.
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Priority Alarm PDR (RSrSF)</td>
                <td className="font-mono-tech">94.2%</td>
                <td><EvidenceStatusBadge status="SIMULATED" /></td>
                <td className="text-xs text-[#52606D]">
                  NS-3 50-node discrete simulation with reserved spreading factor (SF10).
                </td>
              </tr>
              <tr>
                <td className="font-semibold">Multi-Hop End-to-End Latency</td>
                <td className="font-mono-tech">Not yet measured</td>
                <td><EvidenceStatusBadge status="NOT-YET-MEASURED" /></td>
                <td className="text-xs text-[#52606D]">
                  Requires 20+ node field mesh deployment over colliery terrain.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
