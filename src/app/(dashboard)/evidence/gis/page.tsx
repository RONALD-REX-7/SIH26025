import React from 'react';
import Link from 'next/link';
import { EvidenceStatusBadge } from '@/components/evidence/evidence-status-badge';

export default function EvidenceGisPage() {
  return (
    <div className="space-y-4">
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-[#173B57]">
            Multi-Scale GIS &amp; Satellite InSAR Complementarity
          </h2>
          <Link
            href="/gis"
            className="px-3 py-1.5 text-xs font-medium bg-[#173B57] text-[#FFFFFF] rounded-sm hover:bg-[#102C42]"
          >
            Open Live MineGuard GIS Canvas
          </Link>
        </div>
        <p className="text-sm text-[#1D2933] leading-relaxed">
          Satellite C-band InSAR provides broad regional coverage but suffers from
          a <strong>12-day revisit interval</strong> and phase aliasing beyond{' '}
          <strong>~70 cm/year</strong>. Surface IoT nodes fill this temporal and
          gradient blind spot during acute subsidence episodes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            label: 'Sentinel-1 Gradient Limit',
            val: '70 cm/yr',
            status: 'LITERATURE-BACKED' as const,
            note: 'Nyquist C-band (λ = 5.6 cm) limit.',
          },
          {
            label: 'Revisit Frequency (India)',
            val: '12 days',
            status: 'LITERATURE-BACKED' as const,
            note: 'ESA Copernicus repeat schedule.',
          },
          {
            label: 'FLAC3D Trough Benchmark',
            val: '280 mm',
            status: 'SIMULATED' as const,
            note: 'Numerical Moonidih XV model.',
          },
          {
            label: 'Cluster Correlation Radius',
            val: '150 m',
            status: 'PROPOSED' as const,
            note: '28° angle of draw design target.',
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4"
          >
            <div className="text-[11px] font-semibold uppercase text-[#52606D]">
              {card.label}
            </div>
            <div className="font-title text-2xl font-bold text-[#173B57] mt-1">
              {card.val}
            </div>
            <div className="mt-2">
              <EvidenceStatusBadge status={card.status} />
            </div>
            <p className="text-[11px] text-[#52606D] mt-2">{card.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
