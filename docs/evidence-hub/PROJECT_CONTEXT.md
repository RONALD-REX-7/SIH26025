# PROJECT_CONTEXT.md — SIH26025 Technical Context

## Problem Statement

**SIH26025** — Development of an AI-Enabled Low-Cost Real-Time Mine Subsidence
Monitoring, Prediction and Early Warning System for Underground Coal Mines in India.

**Organiser:** Smart India Hackathon 2026
**Nodal Ministry:** Ministry of Coal / Coal India Limited (CIL)
**Benchmark Colliery:** Moonidih Underground Project, BCCL, Jharia Coalfield,
Jharkhand, India
**Regulatory Baseline:** Directorate General of Mines Safety (DGMS), Coal Mines
Regulations 2017 (Reg 112 & 114)

---

## Problem Context

Underground coal mining in India — both bord-and-pillar depillaring and mechanised
longwall extraction — creates extensive underground voids that compromise the
mechanical integrity of surrounding strata. Over time, or abruptly, this
subterranean instability propagates upward, causing surface subsidence.

**Consequences:**
- Destruction of surface infrastructure (railways, pipelines, roads, settlements)
- Irreversible degradation of agricultural land
- Significant risk to human life
- In Jharia Coalfield: compounded by century-old subterranean coal fires

**Current monitoring limitations:**
- Manual field observations and periodic theodolite surveys
- Post-facto damage assessments (inherently reactive)
- Imported commercial monitoring stations: ₹1,50,000–₹4,50,000 per station
- Sparse deployment due to prohibitive cost
- No real-time, continuous surface monitoring capability at scale

---

## Proposed System Architecture

A vertically integrated, open-architecture monitoring platform:

### Pipeline
```
Sense → Acquire → Process → Detect → Communicate → Visualize → Alert
```

### System Layers

1. **Sensor Layer** — Multi-parametric surface nodes with MEMS inclinometers,
   geophones/MEMS microphones, strain/displacement sensors
2. **Signal Conditioning / ADC** — External high-resolution AFEs (ADS1256 24-bit
   for strain; ADS1115 16-bit for environmental)
3. **Edge Processing** — ESP32-S3 microcontroller running TinyML (TFLM) for
   on-node anomaly detection (1D-CNN for vibration, Autoencoders for kinematics)
4. **Wireless Telemetry** — LoRa/LoRaWAN mesh on 865–867 MHz ISM band (WPC India)
5. **Gateway** — LoRa gateway bridging to cellular/fibre backhaul
6. **Cloud / Data Layer** — Time-series database, data aggregation, spatial
   correlation analysis
7. **AI / Spatial Analysis** — Cloud-level multi-node spatial correlation,
   InSAR data fusion (Sentinel-1 SBAS/PS-InSAR), FLAC3D cross-referencing
8. **GIS Dashboard** — Interactive map with deformation heatmaps, panel overlays,
   node status, event tracking
9. **Warning / Alert Layer** — Multi-channel alerts (SMS, email, push, siren)
   with severity tiers (Advisory, Watch, Warning, Critical)

---

## Current Project Status

### What Exists (as of September 2026)
- **Research plan:** Exhaustive 8-step multidisciplinary engineering plan (complete)
- **Problem analysis:** Geotechnical domain analysis, regulatory framework review
- **Architecture design:** Full system architecture designed (proposed, not built)
- **Audit:** Credibility audit of problematic claims (complete)
- **Website:** Evidence Hub (this project — in development)
- **Prior work reference:** Screenshots show a prior "MineGuard" iteration with
  GIS dashboard, sensor fleet, event ledger (TypeScript/Next.js)

### What Is Demonstrated
- Software demonstration of GIS-based dashboard concepts
- Edge AI architectural design for ESP32-S3 + TFLM
- LoRa mesh network design
- InSAR data fusion concept

### What Is Not Yet Demonstrated
- Physical sensor node hardware prototype
- Actual ADC signal conditioning with real strain gauges
- LoRa mesh network in field conditions
- Edge AI inference on physical ESP32 hardware
- End-to-end pipeline from sensor to alert
- Any field deployment or mine-site testing

---

## Current Evidence Gaps

| Component | Gap |
|---|---|
| Sensor resolution | No field SNR data; ADS1256 specs are datasheet values only |
| Edge AI accuracy | No validated model on physical hardware with real geomechanical data |
| LoRa mesh reliability | No empirical PDR data for hilly/forested mine terrain at 865 MHz |
| Weather tolerance | Cannot yet distinguish ground strain from thermal expansion/monsoon effects |
| Training data | No open-source, labelled, high-frequency kinetic datasets for Indian coal mine subsidence |
| Intrinsic safety | No IS certification; Zener barrier approach has documented logistical problems |
| Node cost | BOM estimate only; does not include enclosure, certification, installation |
| Battery/solar life | No field power-budget validation |
| False positive rate | No empirical alarm fatigue assessment |
| End-to-end latency | On-node inference ~4 ms (reference claim); network latency uncharacterised |

---

## Current Limitations

1. **This is a research proposal and software demonstration**, not a deployed
   monitoring system.
2. The AI component is designed for **anomaly detection and decision support**,
   not deterministic collapse prediction.
3. All cost figures are **BOM estimates from retail pricing**, not validated
   procurement costs.
4. No DGMS approval, ATEX/IECEx certification, or intrinsic safety certification
   has been obtained.
5. No field trials have been conducted at any mine site.
6. Training data for ML models relies on **synthetic or proxy datasets**; no
   Indian mine subsidence training data is available.
7. InSAR integration is **conceptual** — no Sentinel-1 data has been processed
   for this project.
8. The "30× cost reduction" claim is based on comparing retail component costs
   against imported commercial station prices, without accounting for
   certification, enclosure, installation, and maintenance costs.

---

## Terminology to Preserve

| Term | Meaning | Usage Note |
|---|---|---|
| Subsidence | Downward ground surface movement due to underground void collapse | Not "sinking" or "settlement" |
| Strata control | Engineering discipline of managing rock mass behaviour | DGMS regulatory term |
| SCAMP | Strata Control and Monitoring Plan | CMR 2017 Reg 123 requirement |
| Depillaring | Systematic extraction of coal pillars in bord-and-pillar mining | Specific extraction method |
| Goaf/goave | Underground void left after coal extraction | Standard mining terminology |
| Edge AI / TinyML | On-device ML inference on microcontrollers | Not "embedded AI" generically |
| TFLM | TensorFlow Lite for Microcontrollers | Specific framework |
| LoRaWAN | Long-Range Wide-Area Network protocol | Not just "LoRa" (which is the modulation) |
| InSAR | Interferometric Synthetic Aperture Radar | Specific remote sensing technique |
| SBAS | Small BAseline Subset (InSAR technique) | Not the satellite navigation system |
| PS-InSAR | Persistent Scatterer InSAR | Specific InSAR variant |
| FLAC3D | Fast Lagrangian Analysis of Continua in 3D | Itasca numerical modelling software |
| Anomaly detection | Statistical deviation identification from baselines | Not "prediction" |
| Decision support | Providing data-driven indicators to human operators | Not "automated decision making" |
| DGMS | Directorate General of Mines Safety | Indian regulatory authority |
| CMR 2017 | Coal Mines Regulations 2017 | Current regulatory framework |
| WPC | Wireless Planning and Coordination Wing | Indian RF spectrum authority |
| ISM band | Industrial, Scientific, and Medical radio band | 865–867 MHz in India |
