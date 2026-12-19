import React from 'react';

const REF_GROUPS = [
  {
    title: 'Statutory & Regulatory Standards',
    items: [
      'DGMS Coal Mines Regulations (CMR) 2017 — Regulations 112, 114 (Strata Control & Monitoring Plan), and 181 (Electrical Safety).',
      'Ministry of Communications, WPC Wing — Gazette Notification GSR 564(E) (De-licensed 865–867 MHz Indian ISM Band, up to 1 W ERP).',
      'IEC 60079-11:2006 — Explosive atmospheres, Equipment protection by intrinsic safety "i".',
    ],
  },
  {
    title: 'Peer-Reviewed Research & Satellite Manuals',
    items: [
      'Boutin et al. (2021) — LoRa RF attenuation in underground mine tunnels, MDPI Sensors 21(17):5905.',
      'European Space Agency (ESA) — Sentinel-1 C-band Interferometric SAR Geotechnical Manual (λ = 5.6 cm, 12-day revisit).',
      'Massonnet et al. — Radar interferometry phase gradient limits for rapid ground deformation.',
    ],
  },
  {
    title: 'Hardware Datasheets & Industry Benchmarks',
    items: [
      'Texas Instruments — ADS1256 (SBAS288K) and ADS1220 24-bit Sigma-Delta ADC Datasheets.',
      'Espressif Systems — ESP32-S3 Technical Reference Manual (Xtensa LX7 dual-core, 512 kB internal SRAM).',
      'Semtech Corporation — SX1262 Sub-GHz LoRa Transceiver Datasheet.',
      'Pepperl+Fuchs — KFD2 Series Galvanic Isolator Specifications.',
      'Coal India Limited (CIL) — Public tender benchmarks for borehole multi-point extensometer installations.',
    ],
  },
];

export default function EvidenceReferencesPage() {
  return (
    <div className="space-y-4">
      {REF_GROUPS.map((group) => (
        <div
          key={group.title}
          className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-5"
        >
          <h2 className="text-base font-bold text-[#173B57] mb-3">
            {group.title}
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-xs text-[#1D2933] leading-relaxed">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
