import React from 'react';
import {
  EVIDENCE_STATUS_META,
  type EvidenceStatus,
} from '@/lib/evidence/evidence-types';

interface EvidenceStatusBadgeProps {
  status: EvidenceStatus;
  className?: string;
}

export function EvidenceStatusBadge({
  status,
  className = '',
}: EvidenceStatusBadgeProps) {
  const meta = EVIDENCE_STATUS_META[status];
  return (
    <span
      title={meta.shortDesc}
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-semibold tracking-wide rounded-sm border whitespace-nowrap ${className}`}
      style={{
        backgroundColor: meta.bg,
        color: meta.text,
        borderColor: meta.border,
      }}
    >
      {meta.label}
    </span>
  );
}
