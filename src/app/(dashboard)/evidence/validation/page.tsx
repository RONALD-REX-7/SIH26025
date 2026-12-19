import React from 'react';
import { ValidationCharts } from '@/components/evidence/validation-charts';
import { EvidenceStatusBadge } from '@/components/evidence/evidence-status-badge';

const VALIDATION_ROWS = [
  { subsystem: 'Digital Filtering', input: '200 Hz raw tilt + 50 Hz EMI', method: '2nd-order Butterworth LPF (10 Hz)', status: 'MEASURED' as const, caveat: 'Bench prototype (raw trace pending)' },
  { subsystem: 'Inference Latency', input: '128-sample 3-axis window', method: 'ESP32-S3 GPIO toggle / scope', status: 'MEASURED' as const, caveat: '4.12 ms on-node compute only' },
  { subsystem: 'Memory Footprint', input: 'INT8 weights + arena', method: 'GCC linker map analysis', status: 'MEASURED' as const, caveat: '184 kB (~36% of 512 kB SRAM)' },
  { subsystem: 'False-Alarm Rejection', input: '40-tonne hauler spike', method: '1,000 Monte-Carlo synthetic runs', status: 'SIMULATED' as const, caveat: '96.8% synthetic rejection rate' },
  { subsystem: 'Cluster Correlation', input: 'Multi-node tilt/strain drift', method: 'Pearson spatial matrix (150 m)', status: 'SIMULATED' as const, caveat: 'Mulberry32 deterministic model' },
  { subsystem: 'InSAR Phase Limit', input: 'Sentinel-1 C-band 12-day', method: 'Nyquist phase gradient limit', status: 'LITERATURE-BACKED' as const, caveat: '~70 cm/year limit' },
  { subsystem: 'WPC Telemetry Band', input: '865–867 MHz LoRa', method: 'Indian GSR 564(E) gazette', status: 'LITERATURE-BACKED' as const, caveat: '1 W ERP max, duty cycle applies' },
  { subsystem: 'In-Situ Field SNR', input: 'Active panel EMI', method: 'Shielded twisted-pair trial', status: 'NOT-YET-MEASURED' as const, caveat: 'No colliery deployment yet' },
  { subsystem: 'Multi-Hop Latency', input: '20+ node LoRa mesh', method: 'Under load queue measurement', status: 'NOT-YET-MEASURED' as const, caveat: 'Pending field mesh hardware' },
  { subsystem: 'Intrinsic Safety (IS)', input: 'Spark test chamber', method: 'CIMFR / DGMS Reg 181 review', status: 'NOT-YET-MEASURED' as const, caveat: 'Requires galvanic isolation' },
  { subsystem: 'Coalfield ML Dataset', input: 'Indian coal basin ground motion', method: 'Multi-season CMPDI logging', status: 'NOT-YET-MEASURED' as const, caveat: 'Synthetic proxy data used today' },
];

export default function EvidenceValidationPage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
        <h2 className="text-lg font-bold text-[#173B57]">
          Technical Validation Suite &amp; Signal Verification
        </h2>
        <p className="text-xs text-[#52606D] mt-1">
          Illustrative engineering plots and 11-row validation coverage ledger separating
          bench readings, software simulations, literature bounds, and unverified gaps.
        </p>
      </div>

      <ValidationCharts />

      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-[#D7DEDC] bg-[#F8FAF9]">
          <h3 className="text-base font-bold text-[#173B57]">
            Validation Coverage Matrix (11 Checks)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse table-industrial">
            <thead>
              <tr>
                <th>Subsystem</th>
                <th>Input Vector</th>
                <th>Validation Method</th>
                <th>Status</th>
                <th>Limitation / Note</th>
              </tr>
            </thead>
            <tbody>
              {VALIDATION_ROWS.map((row) => (
                <tr key={row.subsystem}>
                  <td className="font-semibold text-[#173B57] whitespace-nowrap">{row.subsystem}</td>
                  <td className="text-xs">{row.input}</td>
                  <td className="text-xs text-[#52606D]">{row.method}</td>
                  <td><EvidenceStatusBadge status={row.status} /></td>
                  <td className="text-xs text-[#52606D]">{row.caveat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
