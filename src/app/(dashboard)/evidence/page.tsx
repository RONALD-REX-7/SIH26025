import React from 'react';
import Link from 'next/link';
import { EVIDENCE_ENTRIES } from '@/lib/evidence/evidence-data';
import {
  computeEvidenceCounts,
  EVIDENCE_STATUS_META,
  EVIDENCE_STATUS_ORDER,
} from '@/lib/evidence/evidence-types';
import { EvidenceLedgerTable } from '@/components/evidence/evidence-ledger-table';

export default function EvidenceOverviewPage() {
  const counts = computeEvidenceCounts(EVIDENCE_ENTRIES);

  return (
    <div className="space-y-6">
      {/* Status KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {EVIDENCE_STATUS_ORDER.map((status) => {
          const meta = EVIDENCE_STATUS_META[status];
          return (
            <div
              key={status}
              className="bg-[#FFFFFF] border rounded-sm p-4"
              style={{ borderColor: meta.border }}
            >
              <div
                className="text-[11px] font-semibold tracking-wide uppercase"
                style={{ color: meta.text }}
              >
                {meta.label}
              </div>
              <div
                className="font-title text-3xl font-bold mt-1"
                style={{ color: meta.text }}
              >
                {counts[status]}
              </div>
              <div className="text-xs text-[#52606D] mt-1 font-mono-tech">
                {((counts[status] / EVIDENCE_ENTRIES.length) * 100).toFixed(1)}% of ledger
              </div>
            </div>
          );
        })}
      </div>

      {/* Full-Width Reconciliation Notice */}
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5 space-y-3">
        <h2 className="text-xl font-bold text-[#173B57]">
          Evidence Integrity &amp; 10-Tier Reconciliation Policy
        </h2>
        <p className="text-sm text-[#1D2933] leading-relaxed max-w-4xl">
          This hub transparently separates <strong>measured bench readings</strong>,{' '}
          <strong>software simulations</strong>, <strong>literature-backed references</strong>,{' '}
          <strong>proposed design targets</strong>, and <strong>acknowledged gaps</strong>.
          No synthetic waveform is presented as mine-measured telemetry, and no prototype
          is claimed to hold DGMS or intrinsic-safety (<code>Ex ia</code> / <code>Ex ib</code>) certification.
        </p>
        <p className="text-sm text-[#52606D] leading-relaxed max-w-4xl">
          <strong className="text-[#1D2933]">Reconciliation Note:</strong> Where Evidence Hub marks an entry{' '}
          <code>MEASURED</code> based on lab/bench work without an independently archived
          raw CSV or oscilloscope trace in this repository, it is simultaneously mapped to{' '}
          <strong>Tier 7 (Owner-Reported Bench Reading)</strong> or{' '}
          <strong>Tier 1 (Design BOM)</strong> per MineGuard&apos;s{' '}
          <code>docs/STATUS.md</code> standard.
        </p>
        <div className="flex flex-wrap gap-2.5 pt-2">
          <Link
            href="/evidence/demo"
            className="px-3.5 py-2 text-xs font-medium bg-[#173B57] text-[#FFFFFF] rounded-sm hover:bg-[#102C42]"
          >
            Open Deterministic Demo Rig
          </Link>
          <Link
            href="/evidence/validation"
            className="px-3.5 py-2 text-xs font-medium border border-[#D7DEDC] text-[#173B57] rounded-sm hover:bg-[#EDF1F0]"
          >
            View Validation Charts
          </Link>
          <Link
            href="/evidence/limitations"
            className="px-3.5 py-2 text-xs font-medium border border-[#D7DEDC] text-[#B42318] rounded-sm hover:bg-[#FDF0ED]"
          >
            Review Limitations Ledger
          </Link>
          <Link
            href="/evidence/system"
            className="px-3.5 py-2 text-xs font-medium border border-[#D7DEDC] text-[#1D2933] rounded-sm hover:bg-[#EDF1F0]"
          >
            Explore System Architecture
          </Link>
        </div>
      </div>

      {/* Interactive 23-Entry Evidence Ledger */}
      <div className="space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h2 className="text-xl font-bold text-[#173B57]">
            Master Technical Evidence Ledger ({EVIDENCE_ENTRIES.length} Parameters)
          </h2>
          <p className="text-xs text-[#52606D]">
            Click any row to inspect its source, method, limitations, and 10-Tier reconciliation note.
          </p>
        </div>
        <EvidenceLedgerTable />
      </div>
    </div>
  );
}
