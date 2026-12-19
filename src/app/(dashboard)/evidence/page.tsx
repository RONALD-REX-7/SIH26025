import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { EVIDENCE_ENTRIES, EVIDENCE_HUB_URL } from '@/lib/evidence/evidence-data';
import {
  computeEvidenceCounts,
  EVIDENCE_STATUS_META,
  EVIDENCE_STATUS_ORDER,
} from '@/lib/evidence/evidence-types';
import { EvidenceLedgerTable } from '@/components/evidence/evidence-ledger-table';

export default function EvidenceOverviewPage() {
  const counts = computeEvidenceCounts(EVIDENCE_ENTRIES);

  return (
    <div className="space-y-4">
      {/* Status KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {EVIDENCE_STATUS_ORDER.map((status) => {
          const meta = EVIDENCE_STATUS_META[status];
          return (
            <div
              key={status}
              className="bg-[#FFFFFF] border rounded-sm p-3.5"
              style={{ borderColor: meta.border }}
            >
              <div
                className="text-[11px] font-semibold tracking-wide uppercase"
                style={{ color: meta.text }}
              >
                {meta.label}
              </div>
              <div
                className="font-title text-2xl font-bold mt-1"
                style={{ color: meta.text }}
              >
                {counts[status]}
              </div>
              <div className="text-[11px] text-[#52606D] mt-0.5 font-mono-tech">
                {((counts[status] / EVIDENCE_ENTRIES.length) * 100).toFixed(1)}% of ledger
              </div>
            </div>
          );
        })}
      </div>

      {/* Reconciliation Notice + QR Card */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4 space-y-2">
          <h2 className="text-lg font-bold text-[#173B57]">
            Evidence Integrity &amp; 10-Tier Reconciliation Policy
          </h2>
          <p className="text-sm text-[#1D2933] leading-relaxed">
            This hub transparently separates <strong>measured bench readings</strong>,{' '}
            <strong>software simulations</strong>, <strong>literature-backed references</strong>,{' '}
            <strong>proposed design targets</strong>, and <strong>acknowledged gaps</strong>.
            No synthetic waveform is presented as mine-measured telemetry, and no prototype
            is claimed to hold DGMS or intrinsic-safety (<code>Ex ia</code> / <code>Ex ib</code>) certification.
          </p>
          <p className="text-xs text-[#52606D] leading-relaxed">
            <strong>Reconciliation Note:</strong> Where Evidence Hub marks an entry{' '}
            <code>MEASURED</code> based on lab/bench work without an independently archived
            raw CSV/scope trace in this repository, it is simultaneously mapped to{' '}
            <strong>Tier 7 (Owner-Reported Bench Reading)</strong> or{' '}
            <strong>Tier 1 (Design BOM)</strong> per MineGuard&apos;s{' '}
            <code>docs/STATUS.md</code> standard.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Link
              href="/evidence/demo"
              className="px-3 py-1.5 text-xs font-medium bg-[#173B57] text-[#FFFFFF] rounded-sm hover:bg-[#102C42]"
            >
              Open Deterministic Demo Rig
            </Link>
            <Link
              href="/evidence/validation"
              className="px-3 py-1.5 text-xs font-medium border border-[#D7DEDC] text-[#173B57] rounded-sm hover:bg-[#EDF1F0]"
            >
              View Validation Charts
            </Link>
            <Link
              href="/evidence/limitations"
              className="px-3 py-1.5 text-xs font-medium border border-[#D7DEDC] text-[#B42318] rounded-sm hover:bg-[#FDF0ED]"
            >
              Review Limitations Ledger
            </Link>
          </div>
        </div>

        <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4 flex flex-col items-center justify-center text-center">
          <Image
            src="/evidence/sih26025-evidence-hub-qr.png"
            alt="QR code linking to MineGuard Evidence Hub"
            width={112}
            height={112}
            className="w-28 h-28 border border-[#D7DEDC] p-1 bg-[#FFFFFF]"
          />
          <div className="font-title font-bold text-sm text-[#173B57] mt-2">
            Unified Evidence QR
          </div>
          <p className="text-[11px] text-[#52606D] break-all mt-0.5">
            {EVIDENCE_HUB_URL}
          </p>
        </div>
      </div>

      {/* Interactive 23-Entry Evidence Ledger */}
      <div className="space-y-2">
        <h2 className="text-lg font-bold text-[#173B57]">
          Master Technical Evidence Ledger ({EVIDENCE_ENTRIES.length} Parameters)
        </h2>
        <EvidenceLedgerTable />
      </div>
    </div>
  );
}
