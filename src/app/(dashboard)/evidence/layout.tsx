import React from 'react';
import { EvidenceSubNav } from '@/components/evidence/evidence-sub-nav';

export default function EvidenceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-[#D7DEDC] bg-[#F8FAF9] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#173B57] tracking-tight">
              SIH26025 Public Technical Evidence &amp; Validation Hub
            </h1>
            <p className="text-sm text-[#52606D] mt-0.5 leading-relaxed">
              Integrated evidence ledger reconciling the 5-state hub taxonomy with MineGuard&apos;s 10-Tier standard
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-semibold bg-[#FBF6E9] text-[#7E5500] border border-[#E5CFA0] rounded-sm self-start sm:self-center whitespace-nowrap">
            TRL-4 Software / Bench Prototype
          </span>
        </div>
        <EvidenceSubNav />
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}
