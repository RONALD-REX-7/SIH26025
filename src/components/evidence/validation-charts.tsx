import React from 'react';

export function ValidationCharts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Chart 1: Butterworth LPF */}
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
        <h3 className="text-base font-bold text-[#173B57] mb-1">
          1. Raw vs. 10 Hz Butterworth Low-Pass Filter
        </h3>
        <p className="text-xs text-[#52606D] mb-3">
          Illustrative attenuation of 50 Hz colliery EMI ripple (SIMULATED waveform view).
        </p>
        <svg viewBox="0 0 420 170" className="w-full h-auto border border-[#EDF1F0] bg-[#F8FAF9]">
          <line x1="36" y1="20" x2="36" y2="145" stroke="#CBD2D9" />
          <line x1="36" y1="145" x2="405" y2="145" stroke="#CBD2D9" />
          <polyline
            fill="none"
            stroke="#9AA5B1"
            strokeWidth="1.5"
            points="36,92 48,70 60,112 72,66 84,116 96,68 108,110 120,64 132,114 144,62 156,108 168,58 180,104 192,55 204,98 216,52 228,95 240,48 252,92 264,45 276,88 288,43 300,85 312,42 324,84 336,40 348,80 360,39 372,78 384,38 396,76"
          />
          <polyline
            fill="none"
            stroke="#173B57"
            strokeWidth="2.5"
            points="36,92 84,90 132,87 180,82 228,74 276,66 324,60 372,56 396,54"
          />
          <text x="46" y="34" fontSize="10" fill="#52606D">Raw + 50 Hz EMI (gray)</text>
          <text x="220" y="34" fontSize="10" fill="#173B57" fontWeight="bold">Filtered 10 Hz LPF (navy)</text>
          <text x="36" y="160" fontSize="10" fill="#52606D">0 s</text>
          <text x="378" y="160" fontSize="10" fill="#52606D">10 s</text>
        </svg>
      </div>

      {/* Chart 2: Anomaly score vs 0.65 threshold */}
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
        <h3 className="text-base font-bold text-[#173B57] mb-1">
          2. TinyML Anomaly Score vs. 0.65 Threshold
        </h3>
        <p className="text-xs text-[#52606D] mb-3">
          Confidence accumulation crosses 0.65 only after sustained deviation (SIMULATED).
        </p>
        <svg viewBox="0 0 420 170" className="w-full h-auto border border-[#EDF1F0] bg-[#F8FAF9]">
          <line x1="36" y1="20" x2="36" y2="145" stroke="#CBD2D9" />
          <line x1="36" y1="145" x2="405" y2="145" stroke="#CBD2D9" />
          <line x1="36" y1="62" x2="405" y2="62" stroke="#B42318" strokeDasharray="5,4" />
          <polyline
            fill="none"
            stroke="#2F6B4F"
            strokeWidth="2.5"
            points="36,132 80,128 124,124 168,116 212,102 256,80 300,60 344,44 396,36"
          />
          <circle cx="300" cy="60" r="4" fill="#B42318" />
          <text x="42" y="57" fontSize="10" fill="#B42318" fontWeight="bold">Alert Threshold = 0.65</text>
          <text x="275" y="160" fontSize="10" fill="#52606D">Persistence N=5</text>
          <text x="36" y="160" fontSize="10" fill="#52606D">Baseline</text>
        </svg>
      </div>

      {/* Chart 3: Transient vs Persistent */}
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
        <h3 className="text-base font-bold text-[#173B57] mb-1">
          3. Transient Elastic Pulse vs. Persistent Drift
        </h3>
        <p className="text-xs text-[#52606D] mb-3">
          Distinguishes hauler truck bounce from sustained kinematic shift (SIMULATED).
        </p>
        <svg viewBox="0 0 420 170" className="w-full h-auto border border-[#EDF1F0] bg-[#F8FAF9]">
          <line x1="36" y1="20" x2="36" y2="145" stroke="#CBD2D9" />
          <line x1="36" y1="145" x2="405" y2="145" stroke="#CBD2D9" />
          <polyline
            fill="none"
            stroke="#A85A00"
            strokeWidth="2"
            points="36,132 95,132 115,48 135,132 210,132 230,130 396,130"
          />
          <polyline
            fill="none"
            stroke="#B42318"
            strokeWidth="2.5"
            points="36,132 135,130 185,118 235,98 285,78 335,60 396,46"
          />
          <text x="46" y="34" fontSize="10" fill="#A85A00" fontWeight="bold">Transient Spike (rejected)</text>
          <text x="210" y="34" fontSize="10" fill="#B42318" fontWeight="bold">Persistent Drift (flagged)</text>
        </svg>
      </div>

      {/* Chart 4: Multi-node spatial correlation matrix */}
      <div className="bg-[#FFFFFF] border border-[#D7DEDC] rounded-sm p-4">
        <h3 className="text-base font-bold text-[#173B57] mb-1">
          4. Multi-Node Cross-Correlation Matrix (150 m Radius)
        </h3>
        <p className="text-xs text-[#52606D] mb-3">
          Proposed spatial correlation pattern requiring ≥3 coincident nodes (PROPOSED / SIMULATED).
        </p>
        <div className="grid grid-cols-5 gap-1 text-center text-[11px] font-mono-tech">
          <div className="p-2 font-bold text-[#52606D]">Node</div>
          <div className="p-2 font-bold text-[#173B57]">N1</div>
          <div className="p-2 font-bold text-[#173B57]">N2</div>
          <div className="p-2 font-bold text-[#173B57]">N3</div>
          <div className="p-2 font-bold text-[#173B57]">N4</div>

          {[
            ['N1', '1.00', '0.88', '0.81', '0.24'],
            ['N2', '0.88', '1.00', '0.79', '0.19'],
            ['N3', '0.81', '0.79', '1.00', '0.22'],
            ['N4', '0.24', '0.19', '0.22', '1.00'],
          ].map((row) => (
            <React.Fragment key={row[0]}>
              <div className="p-2 font-bold text-[#173B57] bg-[#F8FAF9]">
                {row[0]}
              </div>
              {row.slice(1).map((val, idx) => {
                const n = Number(val);
                const bg =
                  n >= 0.75 ? '#EAF2ED' : n >= 0.4 ? '#FBF6E9' : '#F8FAF9';
                const color = n >= 0.75 ? '#2F6B4F' : '#52606D';
                return (
                  <div
                    key={`${row[0]}-${idx}`}
                    className="p-2 border border-[#D7DEDC]"
                    style={{ backgroundColor: bg, color }}
                  >
                    {val}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
