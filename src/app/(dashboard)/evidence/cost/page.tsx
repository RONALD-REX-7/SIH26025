import React from 'react';
import { EvidenceStatusBadge } from '@/components/evidence/evidence-status-badge';

const BOM_ITEMS = [
  { part: 'ESP32-S3 Microcontroller Module', cost: '₹550', notes: 'Dual-core LX7 MCU for sensing & Edge AI' },
  { part: 'ADS1256 / 24-bit Sigma-Delta AFE', cost: '₹1,450', notes: 'High-resolution differential bridge ADC (main BOM also lists ADS1220)' },
  { part: 'SX1262 LoRa Transceiver (IN865)', cost: '₹680', notes: '865–867 MHz license-exempt sub-GHz link' },
  { part: 'MEMS Tilt & Vibration Front-End', cost: '₹420', notes: 'Dual-axis inclinometer + vibration channel' },
  { part: 'Solar Power Manager & Li-ion Cell', cost: '₹750', notes: 'Energy harvesting + deep-sleep power gating' },
  { part: 'IP67 Enclosure & Mounting Hardware', cost: '₹1,000', notes: 'Prototype housing, glands, and connectors' },
];

export default function EvidenceCostPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
          <div className="text-xs font-semibold uppercase text-[#52606D]">
            Prototype Node Electronics BOM
          </div>
          <div className="font-title text-3xl font-bold text-[#173B57] mt-1">
            ₹4,850
          </div>
          <div className="mt-2">
            <EvidenceStatusBadge status="MEASURED" />
          </div>
          <p className="text-xs text-[#52606D] mt-2">
            Retail prototype electronics only (Tier 1 Design BOM in main README). Excludes
            CIMFR/DGMS Ex ia certification fees, industrial potting, mounting jigs, and site labor.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
          <div className="text-xs font-semibold uppercase text-[#52606D]">
            Commercial Borehole Extensometer Benchmark
          </div>
          <div className="font-title text-3xl font-bold text-[#173B57] mt-1">
            ₹1.5L – ₹3.0L
          </div>
          <div className="mt-2">
            <EvidenceStatusBadge status="LITERATURE-BACKED" />
          </div>
          <p className="text-xs text-[#52606D] mt-2">
            Published CIL tender benchmark per installed point (includes drilling &amp; grouting).
            Borehole instruments measure deep delamination directly; surface nodes track surface propagation.
          </p>
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-[#D7DEDC] bg-[#F8FAF9]">
          <h2 className="text-base font-bold text-[#173B57]">
            Itemized Prototype Retail BOM (₹4,850 Total)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-industrial">
            <thead>
              <tr>
                <th>Subsystem / Component</th>
                <th>Retail Estimate</th>
                <th>Role &amp; Reconciliation Note</th>
              </tr>
            </thead>
            <tbody>
              {BOM_ITEMS.map((item) => (
                <tr key={item.part}>
                  <td className="font-semibold text-[#173B57]">{item.part}</td>
                  <td className="font-mono-tech font-bold whitespace-nowrap">{item.cost}</td>
                  <td className="text-xs text-[#52606D]">{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
