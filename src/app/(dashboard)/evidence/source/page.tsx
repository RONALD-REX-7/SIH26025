import React from 'react';
import Image from 'next/image';
import { EVIDENCE_HUB_URL } from '@/lib/evidence/evidence-data';

export default function EvidenceSourcePage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5 space-y-3">
        <h2 className="text-lg font-bold text-[#173B57]">
          Source Transparency, Repository Consolidation &amp; QR Asset
        </h2>
        <p className="text-sm text-[#1D2933] leading-relaxed">
          The former standalone <code>SIH26025-Evidence-Hub</code> website has been
          merged directly into the unified <strong>MineGuard (SIH26025)</strong> repository
          (<code>https://github.com/RONALD-REX-7/sih26025</code>) so all dashboards,
          simulations, evidence ledgers, documentation, and source materials live in one place.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 border border-[#D7DEDC] bg-[#F8FAF9] rounded-sm space-y-2 text-xs">
            <h3 className="text-sm font-bold text-[#173B57]">Archived Source Material</h3>
            <ul className="list-disc pl-5 space-y-1 text-[#52606D]">
              <li><code>docs/evidence-hub/docs/</code> — Release, QA, claim audit, and PPT QR guides</li>
              <li><code>docs/evidence-hub/source-material/</code> — Research Plan, Audit of Problematic Claims, SIH PDFs</li>
              <li><code>docs/evidence-hub/assets/</code> — Historical screenshots &amp; demo media</li>
              <li><code>src/lib/evidence/evidence-data.ts</code> — Typed 23-parameter ledger</li>
            </ul>
          </div>

          <div className="p-4 border border-[#D7DEDC] bg-[#F8FAF9] rounded-sm flex items-center gap-4">
            <Image
              src="/evidence/sih26025-evidence-hub-qr.png"
              alt="QR code for unified Evidence Hub"
              width={96}
              height={96}
              className="w-24 h-24 border border-[#D7DEDC] bg-[#FFFFFF] p-1 shrink-0"
            />
            <div className="text-xs space-y-1">
              <div className="font-title font-bold text-sm text-[#173B57]">
                Presentation QR Code
              </div>
              <p className="text-[#52606D] break-all">{EVIDENCE_HUB_URL}</p>
              <a
                href="/evidence/sih26025-evidence-hub-qr.png"
                download="sih26025-evidence-hub-qr.png"
                className="inline-block mt-1 px-2.5 py-1 text-[11px] font-medium bg-[#173B57] text-[#FFFFFF] rounded-sm hover:bg-[#102C42]"
              >
                Download 512×512 PNG
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
