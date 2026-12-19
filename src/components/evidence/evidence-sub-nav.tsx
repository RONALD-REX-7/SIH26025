'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface EvidenceTabGroup {
  label: string;
  items: Array<{ label: string; href: string }>;
}

const EVIDENCE_TAB_GROUPS: EvidenceTabGroup[] = [
  {
    label: 'Overview',
    items: [{ label: 'Overview & Ledger', href: '/evidence' }],
  },
  {
    label: 'Architecture',
    items: [
      { label: 'System', href: '/evidence/system' },
      { label: 'Edge AI', href: '/evidence/edgeai' },
      { label: 'Communication', href: '/evidence/communication' },
      { label: 'GIS & InSAR', href: '/evidence/gis' },
    ],
  },
  {
    label: 'Verification',
    items: [
      { label: 'Demo Rig', href: '/evidence/demo' },
      { label: 'Validation', href: '/evidence/validation' },
      { label: 'Cost & BOM', href: '/evidence/cost' },
    ],
  },
  {
    label: 'Governance',
    items: [
      { label: 'Limitations', href: '/evidence/limitations' },
      { label: 'References', href: '/evidence/references' },
      { label: 'Source', href: '/evidence/source' },
    ],
  },
];

export function EvidenceSubNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Evidence Hub sections"
      className="bg-[#FFFFFF] px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-2.5"
    >
      {EVIDENCE_TAB_GROUPS.map((group, idx) => (
        <div
          key={group.label}
          className={cn(
            'flex flex-wrap items-center gap-1.5',
            idx > 0 && 'md:pl-5 md:border-l md:border-[#D7DEDC]'
          )}
        >
          <span className="font-title text-[11px] font-bold uppercase tracking-wider text-[#5B6871] mr-1">
            {group.label}
          </span>
          {group.items.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  'px-2.5 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap',
                  isActive
                    ? 'bg-[#173B57] text-[#FFFFFF]'
                    : 'text-[#52606D] hover:bg-[#EDF1F0] hover:text-[#173B57]'
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
