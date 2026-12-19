'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import {
  EVIDENCE_CATEGORIES,
  EVIDENCE_ENTRIES,
} from '@/lib/evidence/evidence-data';
import {
  EVIDENCE_STATUS_ORDER,
  type EvidenceStatus,
} from '@/lib/evidence/evidence-types';
import { EvidenceStatusBadge } from './evidence-status-badge';

export function EvidenceLedgerTable() {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<EvidenceStatus | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVIDENCE_ENTRIES.filter((entry) => {
      if (statusFilter !== 'ALL' && entry.status !== statusFilter) return false;
      if (categoryFilter !== 'ALL' && entry.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.id.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.metric.toLowerCase().includes(q) ||
        entry.source.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter, categoryFilter]);

  return (
    <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm overflow-hidden">
      <div className="p-3.5 border-b border-[#D7DEDC] bg-[#F8FAF9] flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="h-4 w-4 text-[#74808A] absolute left-2.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ID, parameter, source, or category..."
            aria-label="Search evidence ledger"
            className="w-full pl-8 pr-3 py-1.5 text-sm border border-[#D7DEDC] rounded-sm bg-[#FFFFFF] text-[#1D2933] focus:outline-none focus:ring-2 focus:ring-[#173B57]/30"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as EvidenceStatus | 'ALL')
            }
            aria-label="Filter by evidence status"
            className="px-2.5 py-1.5 text-xs border border-[#D7DEDC] rounded-sm bg-[#FFFFFF] text-[#1D2933]"
          >
            <option value="ALL">All Statuses (23)</option>
            {EVIDENCE_STATUS_ORDER.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by subsystem category"
            className="px-2.5 py-1.5 text-xs border border-[#D7DEDC] rounded-sm bg-[#FFFFFF] text-[#1D2933]"
          >
            <option value="ALL">All Categories</option>
            {EVIDENCE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <span className="text-xs text-[#52606D] font-mono-tech">
            Showing {filtered.length} / {EVIDENCE_ENTRIES.length}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse table-industrial">
          <thead>
            <tr>
              <th className="w-8" aria-label="Expand details" />
              <th>ID</th>
              <th>Parameter &amp; Metric</th>
              <th>Value</th>
              <th>5-State Status</th>
              <th>10-Tier Mapping</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-8 text-[#52606D]">
                  No evidence entries match your current filter.
                </td>
              </tr>
            ) : (
              filtered.map((entry) => {
                const isOpen = expandedId === entry.id;
                return (
                  <React.Fragment key={entry.id}>
                    <tr
                      className="cursor-pointer"
                      onClick={() =>
                        setExpandedId(isOpen ? null : entry.id)
                      }
                    >
                      <td className="text-[#74808A]">
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </td>
                      <td className="font-mono-tech font-semibold text-[#173B57] whitespace-nowrap">
                        {entry.id}
                      </td>
                      <td>
                        <div className="font-semibold text-[#1D2933]">
                          {entry.title}
                        </div>
                        <div className="text-xs text-[#52606D]">
                          {entry.metric}
                        </div>
                      </td>
                      <td className="font-mono-tech whitespace-nowrap">
                        <strong>{entry.value}</strong>{' '}
                        <span className="text-xs text-[#52606D]">
                          {entry.unit}
                        </span>
                      </td>
                      <td>
                        <EvidenceStatusBadge status={entry.status} />
                      </td>
                      <td className="text-xs text-[#52606D]">
                        {entry.tier10Status}
                      </td>
                      <td className="text-xs text-[#52606D] whitespace-nowrap">
                        {entry.category}
                      </td>
                    </tr>
                    {isOpen && (
                      <tr className="bg-[#F8FAF9]">
                        <td colSpan={7} className="p-5 border-b border-[#D7DEDC]">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-[13px] leading-relaxed">
                            <div>
                              <div className="font-semibold text-[#173B57] uppercase tracking-wider mb-1">
                                Source &amp; Method
                              </div>
                              <p className="text-[#1D2933] mb-1">
                                <strong>{entry.source}</strong> ({entry.source_type}, {entry.date})
                              </p>
                              <p className="text-[#52606D]">{entry.method}</p>
                            </div>
                            <div>
                              <div className="font-semibold text-[#173B57] uppercase tracking-wider mb-1">
                                Notes &amp; Limitations
                              </div>
                              <p className="text-[#1D2933] mb-1">{entry.notes}</p>
                              <p className="text-[#B42318]">
                                <strong>Limitation:</strong> {entry.limitations}
                              </p>
                            </div>
                            <div className="md:col-span-2 pt-2 border-t border-[#D7DEDC]">
                              <span className="font-semibold text-[#173B57]">
                                Taxonomy Reconciliation Note:{' '}
                              </span>
                              <span className="text-[#52606D]">
                                {entry.reconciliationNote}
                              </span>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
