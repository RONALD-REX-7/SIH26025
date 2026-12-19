import { type EvidenceEntry } from './evidence-types';

export const EVIDENCE_HUB_VERSION = '2026-09-28';
export const EVIDENCE_HUB_URL = 'https://mineguard-sih26025.vercel.app/evidence';

export const EVIDENCE_ENTRIES: EvidenceEntry[] = [
  {
    id: 'EV-SENS-01',
    title: 'ADS1256 Theoretical Analog Resolution',
    category: 'Sensing & Instrumentation',
    status: 'LITERATURE-BACKED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote:
      'Manufacturer datasheet specification only; not an achieved field measurement. Main MineGuard BOM also documents TI ADS1220 option.',
    metric: 'ADC Input Voltage Resolution',
    value: '0.3',
    unit: 'µV',
    source: 'Texas Instruments ADS1256 Datasheet (SBAS288K)',
    source_type: 'Manufacturer Datasheet',
    method:
      'Theoretical computation at Gain=64, Sample Rate=2.5 SPS in laboratory shielding',
    date: '2023-11-15',
    notes:
      'Ideal datasheet specification. Subject to severe degradation under active coalfield EMI and long cable runs.',
    limitations:
      'Does not account for heavy mining equipment electromagnetic noise, thermoelectric junction effects, or ground loops.',
  },
  {
    id: 'EV-SENS-02',
    title: 'ADS1256 In-Situ Field Signal-to-Noise Ratio (SNR)',
    category: 'Sensing & Instrumentation',
    status: 'NOT-YET-MEASURED',
    tier10Status: 'Pending — Not Yet Measured / Certified',
    reconciliationNote:
      'Open gap tracked across both Evidence Hub and MineGuard STATUS.md. Do not claim sub-millimeter crack detection without field SNR logs.',
    metric: 'Effective Resolution in Operating Mine Surface',
    value: 'Not yet measured',
    unit: 'dB / µV',
    source: 'Audit-of-Problematic-Claims.txt Issue 1',
    source_type: 'Acknowledged Gap',
    method:
      'Requires field test with differential shielded twisted-pair cabling over active extraction panel',
    date: '2026-09-28',
    notes:
      'Practical resolution depends strictly on digital low-pass filtering and cabling shielding.',
    limitations:
      'Bench prototype has not yet been subjected to 3.3 kV / 6.6 kV mining haulage substation interference.',
  },
  {
    id: 'EV-SENS-03',
    title: 'Dual-Axis MEMS Tilt Inclinometer Zero-Point Stability',
    category: 'Sensing & Instrumentation',
    status: 'MEASURED',
    tier10Status: 'Tier 7 — Owner-Reported Bench Reading (raw log pending)',
    reconciliationNote:
      'Evidence Hub reports 0.015° bench stability; main MineGuard TEST-01 reports ±0.014° BNO085 jitter. Raw CSV logs pending independent verification.',
    metric: 'RMS Angular Noise Floor',
    value: '0.015',
    unit: 'degrees',
    source: 'SIH26025 Bench Laboratory Test Rig',
    source_type: 'Physical Measurement',
    method:
      'Continuous 24-hour static baseline logging on isolated vibration-damping optical breadboard',
    date: '2026-08-12',
    notes:
      'Demonstrated on MPU-6050/ADXL355 sensor front-end coupled with moving-average Kalman filter.',
    limitations:
      'Tested at steady 24°C ambient room temperature; thermal drift across 5°C–48°C Indian summer requires active compensation.',
  },
  {
    id: 'EV-SENS-04',
    title: 'Resistive Bridge Crack Displacement Resolution (Bench)',
    category: 'Sensing & Instrumentation',
    status: 'MEASURED',
    tier10Status: 'Tier 7 — Owner-Reported Bench Reading (raw log pending)',
    reconciliationNote:
      'Controlled indoor micrometer bench reading only; raw calibration log pending attachment.',
    metric: 'Linear Displacement Tracking Threshold',
    value: '0.05',
    unit: 'mm',
    source: 'SIH26025 Micrometer Calibration Bench',
    source_type: 'Physical Measurement',
    method:
      'Precision vernier micrometer displacement fixture recorded across full Wheatstone bridge with ADS1256 PGA=32',
    date: '2026-08-18',
    notes: 'Verified across 0 to 25 mm span under controlled indoor conditions.',
    limitations:
      'Tested without soil/rock coupling elasticity or moisture ingress.',
  },
  {
    id: 'EV-AI-01',
    title: 'ESP32-S3 TinyML On-Node Inference Latency',
    category: 'Edge AI & Anomaly Detection',
    status: 'MEASURED',
    tier10Status: 'Tier 7 — Owner-Reported Bench Reading (raw log pending)',
    reconciliationNote:
      'Covers on-node compute only (ms), NOT end-to-end LoRa network alert latency (seconds to minutes). Raw scope trace pending.',
    metric: 'Model Execution Latency (1D-CNN + Isolation Forest)',
    value: '4.12',
    unit: 'ms',
    source: 'SUKSHMA Reference Prototype Benchmark / SIH26025 Test Rig',
    source_type: 'Physical Measurement',
    method:
      'GPIO pin toggle measured on Rigol DS1054Z digital storage oscilloscope during int8 TFLM forward pass',
    date: '2026-08-22',
    notes:
      'Quantized INT8 model operating on Xtensa LX7 dual-core running at 240 MHz.',
    limitations:
      'Covers compute execution only; excludes sensor sampling acquisition and LoRa payload serialisation.',
  },
  {
    id: 'EV-AI-02',
    title: 'Quantized TinyML Anomaly Model Memory Footprint',
    category: 'Edge AI & Anomaly Detection',
    status: 'MEASURED',
    tier10Status: 'Tier 7 — Owner-Reported Bench Reading (raw log pending)',
    reconciliationNote:
      'Linker-map footprint report for quantized TFLM artifact; independent build reproduction artifact not yet attached in CI.',
    metric: 'Embedded Flash / SRAM Partition Size',
    value: '184',
    unit: 'kB',
    source: 'TensorFlow Lite for Microcontrollers Build Artifact',
    source_type: 'Physical Measurement',
    method:
      'GCC linker map file analysis after full post-training int8 quantization',
    date: '2026-08-24',
    notes:
      'Comfortably occupies ~36% of ESP32-S3 internal 512 kB SRAM.',
    limitations:
      'Evaluated on synthetic dataset feature tensors; weight pruning and tensor arena tuned for fixed window size (128 samples).',
  },
  {
    id: 'EV-AI-03',
    title: 'Transient Disturbance False Alarm Rejection Rate',
    category: 'Edge AI & Anomaly Detection',
    status: 'SIMULATED',
    tier10Status: 'Tier 5 — Software / Mathematical Simulation',
    reconciliationNote:
      'Synthetic Monte-Carlo replay simulation; not a field-measured false-alarm rate.',
    metric: 'False Positive Rejection (Haulage Truck / Transient Spike)',
    value: '96.8',
    unit: '%',
    source: 'SIH26025 Synthetic Replay Simulation Suite',
    source_type: 'Synthetic Model',
    method:
      '1,000 deterministic monte-carlo synthetic perturbation runs comparing elastic recovery vs plastic strain accumulation',
    date: '2026-09-10',
    notes:
      'Sensor fusion logic enforces persistence window (N=5 consecutive cycles) and multi-sensor kinematic concordance.',
    limitations:
      'Synthetic noise models proxy seismic wave propagation; actual dump truck surface acoustic profiles in coal shale need field logging.',
  },
  {
    id: 'EV-AI-04',
    title: 'Longitudinal Indian Coalfield Geomechanical Training Dataset',
    category: 'Edge AI & Anomaly Detection',
    status: 'NOT-YET-MEASURED',
    tier10Status: 'Pending — Not Yet Measured / Certified',
    reconciliationNote:
      'Open data gap. AI is framed strictly as anomaly detection / decision support, not deterministic collapse prediction.',
    metric: 'Public Labeled High-Frequency Ground Motion Records',
    value: 'Not yet available',
    unit: 'records',
    source: 'Audit-of-Problematic-Claims.txt Issue 3',
    source_type: 'Acknowledged Gap',
    method:
      'Requires long-term multi-season data collection partnership with CMPDI / CIL subsidiaries',
    date: '2026-09-28',
    notes:
      'Current ML models trained on synthetic geomechanical trajectories and proxy structural-health vibration benchmarks.',
    limitations:
      'No public open-source repository currently provides high-frequency surface micro-tremor recordings paired with collapse ground-truth in Indian coal basins.',
  },
  {
    id: 'EV-COM-01',
    title: 'WPC Frequency & Effective Radiated Power Compliance',
    category: 'Telemetry & Mesh Network',
    status: 'LITERATURE-BACKED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote:
      'Statutory Indian ISM band regulatory specification (IN865).',
    metric: 'License-Exempt Band & Max Power',
    value: '865–867 MHz / 1000',
    unit: 'mW ERP',
    source: 'Ministry of Communications WPC Gazette Notification GSR 564(E)',
    source_type: 'Statutory Standard',
    method: 'Statutory regulatory review of de-licensed Indian ISM spectrum',
    date: '2023-01-01',
    notes:
      'Allows up to 1 Watt ERP with max duty cycle compliance in 865–867 MHz band.',
    limitations:
      'Restricts continuous carrier broadcasts; enforces aggressive duty cycling on field nodes.',
  },
  {
    id: 'EV-COM-02',
    title: 'Surface LoRa Point-to-Point Range (Line-of-Sight)',
    category: 'Telemetry & Mesh Network',
    status: 'MEASURED',
    tier10Status: 'Tier 7 — Owner-Reported Bench Reading (raw log pending)',
    reconciliationNote:
      'Owner-reported open-ground LOS check (1.25 km). Theoretical link-budget figures in README (8 km surface / 2.5 km underground) are Tier 1 estimates.',
    metric: 'Open Ground Transmission Distance at SF9, 14 dBm',
    value: '1.25',
    unit: 'km',
    source: 'SIH26025 RF Field Benchmark',
    source_type: 'Physical Measurement',
    method:
      'SX1262 LoRa transceiver line-of-sight test with 3 dBi omnidirectional whip antenna at 1.5 m elevation',
    date: '2026-08-30',
    notes:
      'Maintained Packet Delivery Ratio > 95% across unobstructed surface terrain.',
    limitations:
      'Surface open-air measurement; does not reflect heavily undulating spoil heaps, dense sal forest cover, or mining excavation benches.',
  },
  {
    id: 'EV-COM-03',
    title: 'LoRa RF Attenuation in Underground Mine Tunnels',
    category: 'Telemetry & Mesh Network',
    status: 'LITERATURE-BACKED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote:
      'Peer-reviewed empirical tunnel attenuation reference explaining surface-first mesh placement.',
    metric: 'RF Attenuation Coefficient in Confined Galleries',
    value: '10 to 20',
    unit: 'dB/m',
    source: 'Boutin et al. / MDPI Sensors 2021 (sensors-21-05905)',
    source_type: 'Peer-Reviewed Paper',
    method:
      'Empirical electromagnetic wave propagation measurements in underground tunnel rough waveguide',
    date: '2021-09-01',
    notes:
      'Confirms why our sensor network is deployed strictly on the SURFACE above extraction panels, not inside deep galleries.',
    limitations:
      'Underground radio links suffer catastrophic waveguide cutoff; surface mesh completely circumvents this constraint.',
  },
  {
    id: 'EV-COM-04',
    title: 'Multi-Hop Mesh Network End-to-End Latency',
    category: 'Telemetry & Mesh Network',
    status: 'NOT-YET-MEASURED',
    tier10Status: 'Pending — Not Yet Measured / Certified',
    reconciliationNote:
      'Separates on-node inference (ms) from multi-hop LoRa end-to-end delivery (seconds to minutes).',
    metric: 'End-to-End Multi-Hop Latency Under Load',
    value: 'Not yet measured',
    unit: 'seconds',
    source: 'Audit-of-Problematic-Claims.txt Issue 4',
    source_type: 'Acknowledged Gap',
    method:
      'Requires 20+ node physical deployment over undulating terrain to measure routing queue delay and packet collision latency',
    date: '2026-09-28',
    notes:
      'On-node Edge AI acts in 4.12 ms; total delivery time to central server depends on multi-hop routing and LoRaWAN duty cycle limits.',
    limitations:
      "Cannot be claimed as 'milliseconds end-to-end' without multi-node field telemetry hardware.",
  },
  {
    id: 'EV-COM-05',
    title: 'RSrSF Priority Alarm Packet Delivery Ratio (PDR)',
    category: 'Telemetry & Mesh Network',
    status: 'SIMULATED',
    tier10Status: 'Tier 5 — Software / Mathematical Simulation',
    reconciliationNote:
      'Discrete network simulation result; not measured on a physical 50-node deployment.',
    metric: 'High-Priority Alarm Reception Under Network Congestion',
    value: '94.2',
    unit: '%',
    source: 'NS-3 Discrete Network Simulation / Industrial IoT Profile',
    source_type: 'Synthetic Model',
    method:
      'Network simulation of 50 concurrent nodes with reserved spreading factor (SF10) during burst event',
    date: '2026-09-05',
    notes:
      'Prioritized alarm channel preempts routine background environmental heartbeats.',
    limitations:
      'Idealized radio channel assumptions; actual co-channel interference from nearby colliery VHF/UHF radios not modeled.',
  },
  {
    id: 'EV-GEO-01',
    title: 'Sentinel-1 InSAR Phase Aliasing Gradient Limit',
    category: 'Geotechnical & Multi-Scale',
    status: 'LITERATURE-BACKED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote: 'Derived from C-band radar physics and ESA documentation.',
    metric: 'Maximum Resolvable Subsidence Rate',
    value: '70',
    unit: 'cm/year',
    source: 'ESA Sentinel-1 Geotechnical Manual / Massonnet et al.',
    source_type: 'Peer-Reviewed Paper',
    method:
      'Nyquist phase gradient threshold computation based on C-band radar wavelength (λ = 5.6 cm) and 12-day revisit interval',
    date: '2020-05-10',
    notes:
      'Demonstrates why satellite InSAR fails during acute, discontinuous ground failure and requires continuous ground IoT mesh.',
    limitations:
      'Applies to Sentinel-1 C-band. L-band SAR (e.g. NISAR) provides higher gradient tolerance but longer revisit cycles.',
  },
  {
    id: 'EV-GEO-02',
    title: 'Sentinel-1 Constellation Revisit Frequency (India)',
    category: 'Geotechnical & Multi-Scale',
    status: 'LITERATURE-BACKED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote: 'Published ESA orbital repeat schedule over Indian coalfields.',
    metric: 'Interferometric Pair Acquisition Interval',
    value: '12',
    unit: 'days',
    source: 'European Space Agency (ESA) Copernicus Constellation Schedule',
    source_type: 'Statutory Standard',
    method:
      'Orbital mechanics and radar imaging acquisition plan over Dhanbad / Raniganj coal basins',
    date: '2024-01-01',
    notes:
      'Confirms InSAR is inherently retrospective; real-time early warning requires local autonomous sensing.',
    limitations:
      'Single operational satellite (Sentinel-1A) since Sentinel-1B malfunction; repeat cycle remains 12 days.',
  },
  {
    id: 'EV-GEO-03',
    title: 'FLAC3D Numerical Subsidence Limit Benchmark (Moonidih XV)',
    category: 'Geotechnical & Multi-Scale',
    status: 'SIMULATED',
    tier10Status: 'Tier 5 — Software / Mathematical Simulation',
    reconciliationNote: 'Numerical modeling boundary condition; not field-monitored data.',
    metric: 'Maximum Predicted Surface Trough Depth',
    value: '280',
    unit: 'mm',
    source: 'FLAC3D Geomechanical Model for 280m Depth Longwall Panel',
    source_type: 'Synthetic Model',
    method:
      'Elastoplastic Mohr-Coulomb constitutive modeling with strain-softening post-failure criteria',
    date: '2026-09-12',
    notes:
      'Simulated profile cross-referenced as theoretical boundary limits in early warning decision logic.',
    limitations:
      'Homogeneous geological layer assumptions; does not account for unmapped hidden tectonic faults or aquifer ingress.',
  },
  {
    id: 'EV-GEO-04',
    title: 'Multi-Node Spatial Cluster Correlation Radius',
    category: 'Geotechnical & Multi-Scale',
    status: 'PROPOSED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote: 'Architectural design target pending controlled panel test.',
    metric: 'Coincident Anomaly Radius for Colliery Alert Confirmation',
    value: '150',
    unit: 'meters',
    source: 'SIH26025 System Engineering Architecture Target',
    source_type: 'Engineering Target',
    method:
      'Geometrical zone of influence calculation based on angle of draw (28° for Jharia sandstone-shale strata)',
    date: '2026-09-15',
    notes:
      'Requires at least 3 adjacent nodes reporting persistent kinematic anomalies before issuing Level 3 Mine Advisory.',
    limitations:
      'Engineering target requiring calibration during future controlled panel extraction test.',
  },
  {
    id: 'EV-POW-01',
    title: 'ESP32-S3 Deep Sleep Current Consumption',
    category: 'Power & Energy',
    status: 'MEASURED',
    tier10Status: 'Tier 7 — Owner-Reported Bench Reading (raw log pending)',
    reconciliationNote:
      'Owner-reported bench multimeter reading at 25°C; raw logging export pending.',
    metric: 'Quiescent Sleep Current at 3.3V',
    value: '14.2',
    unit: 'µA',
    source: 'SIH26025 Power Profiling Laboratory Bench',
    source_type: 'Physical Measurement',
    method:
      'Keithley DMM6500 6½-digit precision digital multimeter current logging in RTC deep-sleep mode',
    date: '2026-08-15',
    notes:
      'Sensors and AFE powered down via high-side P-channel MOSFET switch during sleep cycles.',
    limitations:
      'Measured at 25°C; elevated ambient heat (45°C) increases electrolytic capacitor and silicon leakage current.',
  },
  {
    id: 'EV-POW-02',
    title: 'Daily Node Energy Balance (Solar + Li-ion)',
    category: 'Power & Energy',
    status: 'SIMULATED',
    tier10Status: 'Tier 5 — Software / Mathematical Simulation',
    reconciliationNote:
      'Analytical insolation/duty-cycle energy budget model; field battery endurance not yet measured.',
    metric: 'Daily Energy Consumption vs Harvested Generation',
    value: '24.8 vs 120',
    unit: 'mAh / day',
    source: 'SIH26025 Solar Insolation Energy Model',
    source_type: 'Synthetic Model',
    method:
      'Duty cycle simulation: 59 sec deep sleep + 1 sec active sampling/inference every minute with 1W panel at 4.5 peak sun hours',
    date: '2026-09-08',
    notes:
      'Yields an energy surplus of ~95 mAh/day, enabling 10+ days autonomy during monsoon overcast conditions.',
    limitations:
      'Model assumes clean solar panel; coal dust deposition in active mining zones requires periodic maintenance.',
  },
  {
    id: 'EV-IS-01',
    title: 'Galvanic Isolation Electrical Energy Separation',
    category: 'Regulatory & Intrinsic Safety',
    status: 'LITERATURE-BACKED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote:
      'Addresses Audit Issue 2 (Zener barrier earth-loop limitation) using galvanic isolation as the proposed field architecture.',
    metric: 'Isolation Working Voltage',
    value: '250',
    unit: 'VAC / VDC',
    source: 'IEC 60079-11:2006 / Pepperl+Fuchs KFD2 Series Specifications',
    source_type: 'Statutory Standard',
    method:
      'Industrial intrinsic safety isolator datasheet and standards verification',
    date: '2024-03-01',
    notes:
      'Replaces vulnerable Zener barriers for distributed surface field deployments; eliminates impractical miles of dedicated copper IS earth loops.',
    limitations:
      'Component-level architecture; complete node assembly requires formal testing and certification.',
  },
  {
    id: 'EV-IS-02',
    title: "DGMS / CIMFR Ex 'ia' Field Compliance Certification",
    category: 'Regulatory & Intrinsic Safety',
    status: 'NOT-YET-MEASURED',
    tier10Status: 'Pending — Not Yet Measured / Certified',
    reconciliationNote:
      'No intrinsic-safety certification, Ex ia/Ex ib compliance, or DGMS approval is claimed for the prototype.',
    metric: 'Statutory Approval Under CMR 2017 Reg 181',
    value: 'Prototype stage; not yet certified',
    unit: 'Certificate Status',
    source: 'Audit-of-Problematic-Claims.txt Issue 2',
    source_type: 'Acknowledged Gap',
    method:
      'Requires formal submission of final flameproof/IS potted enclosure to CIMFR Dhanbad for spark test apparatus evaluation',
    date: '2026-09-28',
    notes:
      'Current laptop and bench prototypes do not hold intrinsic safety certification. No operational mine deployment claimed.',
    limitations:
      'Mandatory legal requirement before physical testing inside operational DGMS-governed coal mine boundaries.',
  },
  {
    id: 'EV-COST-01',
    title: 'Prototype Sensor Node Bill of Materials (BOM)',
    category: 'Cost & Scalability',
    status: 'MEASURED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote:
      'Main MineGuard README classifies ₹4,850 as Tier 1 Design BOM estimate; Evidence Hub records retail procurement sum. Excludes certification & installation.',
    metric: 'Single Autonomous Smart Node Hardware Cost',
    value: '4,850',
    unit: 'INR',
    source: 'SIH26025 Procurement Receipts & Component Invoices',
    source_type: 'Physical Measurement',
    method:
      'Sum of retail procurement for ESP32-S3, ADS1256, SX1262 LoRa, MEMS tilt, solar power manager, Li-ion cell, and IP67 enclosure',
    date: '2026-08-05',
    notes:
      'Transparent retail breakdown: ESP32-S3 (₹550), ADS1256 AFE (₹1,450), SX1262 LoRa (₹680), MEMS Tilt/Vibe (₹420), Power/Solar (₹750), Enclosure & misc (₹1,000).',
    limitations:
      "Reflects prototype electronics only; excludes industrial Ex 'ia' certification testing fees, commercial mounting jigs, and site installation labor.",
  },
  {
    id: 'EV-COST-02',
    title: 'Commercial Borehole Multi-Point Extensometer Installation',
    category: 'Cost & Scalability',
    status: 'LITERATURE-BACKED',
    tier10Status: 'Tier 1 — Design / Literature Baseline',
    reconciliationNote:
      'Public tender benchmark used solely for order-of-magnitude cost context.',
    metric: 'Installed Cost per Monitoring Point',
    value: '1,50,000 to 3,00,000',
    unit: 'INR',
    source:
      'Coal India Limited (CIL) Geotechnical Instrumentation Tender Benchmarks',
    source_type: 'Manufacturer Datasheet',
    method:
      'Analysis of published public tender notices for DGMS SCAMP extensometer drilling, grouting, and sensor head procurement',
    date: '2023-10-12',
    notes:
      'Demonstrates why traditional deep borehole monitoring is sparse and cost-prohibitive for expansive panel coverage.',
    limitations:
      'Borehole extensometers measure deep subterranean strata delamination directly, which surface nodes detect indirectly via surface propagation.',
  },
];

export const EVIDENCE_CATEGORIES = Array.from(
  new Set(EVIDENCE_ENTRIES.map((e) => e.category))
);
