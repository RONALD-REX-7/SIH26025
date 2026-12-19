import { describe, expect, it } from 'vitest';
import { EVIDENCE_ENTRIES } from './evidence-data';
import { computeEvidenceCounts, mulberry32 } from './evidence-types';

describe('SIH26025 Evidence Hub Data Integrity', () => {
  it('contains all 23 unique evidence entries', () => {
    expect(EVIDENCE_ENTRIES).toHaveLength(23);
    const ids = new Set(EVIDENCE_ENTRIES.map((e) => e.id));
    expect(ids.size).toBe(23);
  });

  it('preserves exact 5-state taxonomy counts', () => {
    const counts = computeEvidenceCounts(EVIDENCE_ENTRIES);
    expect(counts).toEqual({
      MEASURED: 7,
      SIMULATED: 4,
      'LITERATURE-BACKED': 7,
      PROPOSED: 1,
      'NOT-YET-MEASURED': 4,
    });
  });

  it('maps every entry to a 10-tier reconciliation label with source and limitations', () => {
    for (const entry of EVIDENCE_ENTRIES) {
      expect(entry.tier10Status.length).toBeGreaterThan(0);
      expect(entry.reconciliationNote.length).toBeGreaterThan(0);
      expect(entry.source.length).toBeGreaterThan(0);
      expect(entry.limitations.length).toBeGreaterThan(0);
    }
  });

  it('provides a deterministic Mulberry32 PRNG for the /evidence/demo simulator', () => {
    const a = mulberry32(26025);
    const b = mulberry32(26025);
    const seqA = [a(), a(), a(), a()];
    const seqB = [b(), b(), b(), b()];
    expect(seqA).toEqual(seqB);
  });
});
