import React from 'react';
import Link from 'next/link';
import { EVIDENCE_HUB_URL } from '@/lib/evidence/evidence-data';

export default function EvidenceSourcePage() {
  return (
    <div className="space-y-5">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-6 space-y-4">
        <h2 className="text-xl font-bold text-[#173B57]">
          Source Transparency &amp; Repository Consolidation
        </h2>
        <p className="text-sm text-[#1D2933] leading-relaxed max-w-4xl">
          The former standalone <code>SIH26025-Evidence-Hub</code> website has been
          merged directly into this single unified <strong>MineGuard (SIH26025)</strong>{' '}
          application and repository so all dashboards, simulations, evidence ledgers,
          documentation, and source materials live in one place.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div className="p-5 border border-[#D7DEDC] bg-[#F8FAF9] rounded-sm space-y-2.5">
            <h3 className="text-base font-bold text-[#173B57]">
              Primary Deployment &amp; Repository
            </h3>
            <ul className="space-y-2 text-sm text-[#1D2933]">
              <li>
                <strong>Live Production URL:</strong>{' '}
                <Link
                  href="/evidence"
                  className="text-[#173B57] underline underline-offset-2 break-all"
                >
                  {EVIDENCE_HUB_URL}
                </Link>
              </li>
              <li>
                <strong>GitHub Repository:</strong>{' '}
                <a
                  href="https://github.com/RONALD-REX-7/SIH26025"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#173B57] underline underline-offset-2 break-all"
                >
                  https://github.com/RONALD-REX-7/SIH26025
                </a>
              </li>
              <li>
                <strong>Typography Standard:</strong> Times New Roman (titles &amp; important text), Arial (body &amp; UI).
              </li>
            </ul>
          </div>

          <div className="p-5 border border-[#D7DEDC] bg-[#F8FAF9] rounded-sm space-y-2.5">
            <h3 className="text-base font-bold text-[#173B57]">
              Archived Source Material
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#52606D]">
              <li>
                <code className="text-[#1D2933]">docs/evidence-hub/docs/</code> — Release, QA, and claim audit records
              </li>
              <li>
                <code className="text-[#1D2933]">docs/evidence-hub/source-material/</code> — Research Plan, Audit of Problematic Claims, SIH PDFs
              </li>
              <li>
                <code className="text-[#1D2933]">docs/evidence-hub/assets/</code> — Historical screenshots &amp; demo media
              </li>
              <li>
                <code className="text-[#1D2933]">src/lib/evidence/evidence-data.ts</code> — Typed 23-parameter ledger
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
