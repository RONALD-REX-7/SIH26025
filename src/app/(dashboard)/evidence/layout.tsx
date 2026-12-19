import React from 'react';
import { EvidenceSubNav } from '@/components/evidence/evidence-sub-nav';

export default function EvidenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-[#D7DEDC] bg-[#F8FAF9] flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#173B57] tracking-tight">
              SIH26025 Public Technical Evidence &amp; Validation Hub
            </h1>
            <p className="text-xs text-[#52606D]">
              Integrated evidence ledger reconciling the 5-state hub taxonomy with MineGuard&apos;s 10-Tier standard
            </p>
          </div>
          <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold bg-[#FBF6E9] text-[#7E5500] border border-[#E5CFA0] rounded-sm self-start sm:self-center">
            TRL-4 Software / Bench Prototype
          </span>
        </div>
        <EvidenceSubNav />
      </div>
      <div>{children}</div>
    </div>
  );
}
