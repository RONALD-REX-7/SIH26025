'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const EVIDENCE_TABS = [
  { label: 'Overview', href: '/evidence' },
  { label: 'System', href: '/evidence/system' },
  { label: 'Edge AI', href: '/evidence/edgeai' },
  { label: 'Communication', href: '/evidence/communication' },
  { label: 'GIS & InSAR', href: '/evidence/gis' },
  { label: 'Demo Rig', href: '/evidence/demo' },
  { label: 'Validation', href: '/evidence/validation' },
  { label: 'Cost & BOM', href: '/evidence/cost' },
  { label: 'Limitations', href: '/evidence/limitations' },
  { label: 'References', href: '/evidence/references' },
  { label: 'Source', href: '/evidence/source' },
];

export function EvidenceSubNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Evidence Hub sections"
      className="flex flex-wrap gap-1 border-b border-[#D7DEDC] bg-[#FFFFFF] px-3 py-2 rounded-t-sm"
    >
      {EVIDENCE_TABS.map((tab) => {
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
    </nav>
  );
}
