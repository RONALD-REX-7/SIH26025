# Production Release Report — SIH26025 Evidence Hub

**Release Date:** 2026-09-28  
**Release Tag:** `v1.0.0-production`  
**Maturity Level:** TRL-4 Software Demonstration / Engineering Validation Portal  
**Problem Statement:** SIH26025 — Development of an AI-Enabled Low-Cost Real-Time Mine Subsidence Monitoring, Prediction and Early Warning System for Underground Coal Mines in India  

---

## 1. Primary Release Endpoints & Identifiers

| Parameter | Value / Location |
|---|---|
| **Project** | SIH26025 Evidence Hub |
| **Public Production URL** | [https://sih26025-evidence-hub.vercel.app](https://sih26025-evidence-hub.vercel.app) |
| **Vercel Deployment ID** | `dpl_5HCyCPBxBZ8Pu8CWThf5VSs8WfLC` |
| **Deployment Direct URL** | `https://sih26025-evidence-gp13k83te-spirit16.vercel.app` |
| **Repository Scope** | Local repository isolated in `SIH26025-Evidence-Hub` |
| **QR Code Asset Location** | `assets/sih26025-evidence-hub-qr.png` (High-DPI 512×512) |
| **Primary PPT Link File** | `docs/SIH_PPT_LINK.txt` |
| **QR Presentation Guide** | `docs/PPT_QR_USAGE.md` |

---

## 2. Major Engineering Capabilities Delivered

1. **Disciplined Engineering Design System:**
   - Complete visual reset eliminating all AI clichés (neon glow, glassmorphism, decorative gradient blobs, floating cards).
   - Crisp, light-first `#F5F6F7` palette with `#17212B` primary typography, `#173B5C` engineering navy, and semantic status borders.
   - High information density, monospace technical readouts, and responsive 12-column grid.

2. **Standardized Five-State Evidence Registry:**
   - Central data store in `data/evidence.json` with 23 standardized technical parameters across 7 categories.
   - Dynamic JavaScript counter (`shared.js`) calculating live counts:
     - `MEASURED`: 7
     - `SIMULATED`: 4
     - `LITERATURE-BACKED`: 7
     - `PROPOSED`: 1
     - `NOT-YET-MEASURED`: 4
   - Client-side searchable and filterable ledger embedded across overview and validation views.

3. **Deterministic Laptop Simulation Engine (`/demo.html`):**
   - Mulberry32 PRNG (seed: 26025) providing identical, repeatable test executions without hardware attached.
   - 4-channel real-time oscillogram canvas (Tilt, Displacement, Vibration, Anomaly Score).
   - 3 switchable evaluator scenarios: *Normal Baseline*, *Transient Disturbance* (dump truck false alarm rejection), and *Persistent Anomaly* (confidence accumulation to Level 3 Critical).
   - Explicit disclaimers highlighting **What This Demo Proves** vs **What This Demo Does Not Prove**.

4. **Technical Validation Suite (`/validation.html`):**
   - 4 precision SVG engineering charts:
     1. Raw vs. 10 Hz Butterworth Low-Pass Filter (50 Hz colliery noise rejection)
     2. Dual-model TinyML anomaly score vs. 0.65 threshold crossing
     3. Transient elastic pulse vs. persistent plastic ground deformation
     4. Multi-node cross-correlation matrix across 150 m draw radius
   - 11-row test ledger with test inputs, methods, outputs, evidence states, and limitations.

5. **Defensible Subsystem Architecture:**
   - **Edge AI (`/edgeai.html`):** 7-stage pipeline, 180 KB SRAM budget on ESP32-S3, 4.12 ms measured inference time, false-alarm rejection strategy.
   - **Communication (`/communication.html`):** WPC GSR 564(E) 865–867 MHz specs, license-free rules, and clear separation between on-node latency (4 ms) and multi-second LoRa network delay.
   - **GIS & Multi-Scale (`/gis.html`):** Satellite InSAR phase gradient limits (~70 cm/yr) paired with high-frequency surface IoT nodes.
   - **Cost & Scalability (`/cost.html`):** ₹4,850 retail prototype BOM with explicit breakdown of industrialization costs; scalable 4-tier conceptual progression.
   - **Engineering Limitations (`/limitations.html`):** 10-row master constraint ledger directly addressing EMI, battery degradation, RF propagation, and geological uncertainty.
   - **Traceable References (`/references.html`):** 5 categorized sections covering DGMS circulars, CMPDI guidelines, peer-reviewed research, and hardware datasheets.

---

## 3. Evidence Coverage Breakdown

All 23 active parameters are accounted for in `data/evidence.json`:

```
┌────────────────────────────────────────────────────────┐
│               ACTIVE EVIDENCE REGISTRY (23)            │
├────────────────────┬───────┬───────────────────────────┤
│ Status             │ Count │ Percentage                │
├────────────────────┼───────┼───────────────────────────┤
│ MEASURED           │   7   │ 30.4%                     │
│ SIMULATED          │   4   │ 17.4%                     │
│ LITERATURE-BACKED  │   7   │ 30.4%                     │
│ PROPOSED           │   1   │  4.3%                     │
│ NOT-YET-MEASURED   │   4   │ 17.4%                     │
└────────────────────┴───────┴───────────────────────────┘
```

---

## 4. Validation Coverage Matrix

| Subsystem | Input Vector | Validation Method | Current Evidence Status |
|---|---|---|---|
| **Digital Filtering** | 200 Hz raw tilt + 50 Hz EMI | 2nd-order Butterworth LPF (10 Hz cutoff) | `MEASURED` (Bench prototype) |
| **Inference Latency** | 128-sample 3-axis window | Dual-core ESP32-S3 cycle counter | `MEASURED` (4.12 ms ± 0.28 ms) |
| **SRAM Arena** | Int8 weights + activation buffer | Micro-allocator heap measurement | `MEASURED` (180 KB arena) |
| **False Alarm Rejection** | 40-tonne hauler vibration pulse | Multi-sensor persistence logic (3 consecutive) | `SIMULATED` (Deterministic model) |
| **Cluster Correlation** | Simultaneous tilt/strain drift | Pearson spatial cross-correlation matrix | `SIMULATED` (Mulberry32 generator) |
| **InSAR Phase Limit** | Sentinel-1 12-day C-band interferometry | Literature gradient limit calculation | `LITERATURE-BACKED` (~70 cm/yr limit) |
| **WPC Telemetry Band** | 865–867 MHz LoRa modulation | Indian GSR 564(E) statutory gazette | `LITERATURE-BACKED` (1 W ERP limit) |
| **Strata Penetration PDR**| Multi-hop LoRa mesh underground | In-situ packet reception measurement | `NOT-YET-MEASURED` (Pending colliery trial)|
| **Intrinsic Safety (IS)** | Spark ignition barrier design | CIMFR / DGMS certified test chamber | `NOT-YET-MEASURED` (Requires galvanic barrier)|

---

## 5. Known Engineering Limitations

1. **Hardware Maturity:** Physical prototype testing has been conducted exclusively under laboratory workbench conditions. No underground mine shaft deployment has been performed to date.
2. **Certification:** Prototype units use commercial development modules and do not hold Ex ia / Ex ib intrinsic safety certifications. Industrial field deployment requires galvanic isolation barriers and formal DGMS approval.
3. **RF Propagation:** LoRaWAN mesh communication figures represent line-of-sight and theoretical link budgets; penetration through overburden strata has not been empirically verified.
4. **AI Role:** The machine learning algorithms demonstrate statistical anomaly detection and early warning risk scoring, not deterministic prediction of geological roof fall.

---

## 6. Release Verification Checklist

- [x] All 11 HTML pages compile without errors (`vite build` completed in < 1s).
- [x] Zero JavaScript console errors or unhandled promise rejections.
- [x] Vercel edge deployment active and publicly accessible at `https://sih26025-evidence-hub.vercel.app`.
- [x] High-DPI QR code generated at `assets/sih26025-evidence-hub-qr.png`.
- [x] SIH presentation link file created at `docs/SIH_PPT_LINK.txt`.
- [x] Presentation QR usage guide created at `docs/PPT_QR_USAGE.md`.
- [x] 24-point claim audit cataloged in `docs/FINAL_CLAIM_AUDIT.md`.
- [x] Production QA report completed in `docs/FINAL_QA_REPORT.md`.
- [x] Root `README.md` updated with technical depth and zero marketing hyperbole.

---
*Authorized for Smart India Hackathon (SIH 2026) Technical Review.*
