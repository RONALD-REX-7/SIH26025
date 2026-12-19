# SIH 2026 Presentation QR Code Guidance — SIH26025

**Project:** SIH26025 — AI-Enabled Low-Cost Real-Time Mine Subsidence Monitoring, Prediction and Early Warning System for Underground Coal Mines in India  
**Target Destination:** Public Technical Evidence & Validation Hub  
**Production URL:** [https://sih26025-evidence-hub.vercel.app](https://sih26025-evidence-hub.vercel.app)  
**QR Asset Path:** `assets/sih26025-evidence-hub-qr.png`

---

## 1. Recommended Presentation Banner & Label

When embedding the QR code into your presentation slides (e.g. Title slide, Architecture slide, Evaluation/Results slide, and Conclusion slide), use the following clear, authoritative label:

```
┌─────────────────────────────────────────────────────────────┐
│                 SCAN TO VERIFY OUR SYSTEM                   │
│        Live Evidence, TRL-4 Replay Engine & BOM Ledger      │
│            https://sih26025-evidence-hub.vercel.app         │
└─────────────────────────────────────────────────────────────┘
```

**Recommended Caption Text:**
> *"Scan with any smartphone or tablet to inspect our live interactive simulation engine, complete 23-parameter evidence registry, credibility audit resolutions, and reproducible engineering ledger."*

---

## 2. Immediate Evaluator User Journey

The QR code intentionally routes evaluators and jury members directly to the **Public Evidence Hub** rather than a raw code repository. Upon scanning, evaluators are immediately presented with three prominent, top-level navigation routes on the homepage:

1. **WATCH DEMO (`/demo.html`)**
   - Launches the deterministic multi-trace telemetry oscillogram (Tilt, Displacement, Vibration, Anomaly Score).
   - Allows switching across 3 deterministic scenarios: *Normal Baseline*, *Transient Disturbance* (demonstrating false-alarm rejection), and *Persistent Anomaly* (demonstrating dual-model confidence accumulation).
   - Clearly displays **What This Demo Proves** vs. **What This Demo Does Not Prove**.

2. **VERIFY RESULTS (`/validation.html`)**
   - Displays 4 calibrated SVG engineering plots with units, noise reject filters, threshold crossings, and spatial cross-correlation matrices.
   - Provides an 11-row verification matrix (`TEST`, `INPUT`, `METHOD`, `OUTPUT`, `EVIDENCE STATUS`, `LIMITATION`).
   - Embeds the full 23-record searchable and filterable Evidence Registry.

3. **VIEW ENGINEERING (`/system.html` & Technical Sections)**
   - Explains the complete physical-to-digital signal chain: 7-stage edge inference (`/edgeai.html`), WPC-compliant LoRa mesh telemetry (`/communication.html`), multi-scale InSAR-IoT integration (`/gis.html`), audited component BOM (`/cost.html`), engineering constraints (`/limitations.html`), and academic citations (`/references.html`).

---

## 3. Placement Recommendations Across Slide Deck

| Slide # | Slide Subject | QR Purpose / Callout |
|---|---|---|
| **Slide 1** | Title & Overview | Instant credibility anchor: *"All claims in this presentation are backed by our public validation portal."* |
| **Slide 5** | System Architecture | Direct access to the physical-to-digital signal pipeline and WPC LoRa telemetry specs. |
| **Slide 8** | Edge AI & Signal Processing | Direct access to the TinyML 1D-CNN + Isolation Forest decision-support pipeline. |
| **Slide 11** | Results & Verification | Live proof of false alarm rejection during the presentation Q&A session. |
| **Slide 14** | Cost & Scalability | Transparent component-level BOM ledger (₹4,850 prototype vs industrial field BOM). |
| **Slide 16** | Conclusion / Q&A | Remains on screen during judge interrogation for real-time mobile verification. |

---

## 4. Technical Asset Specifications

- **Asset File:** `assets/sih26025-evidence-hub-qr.png`
- **Resolution:** 512 × 512 px (High-DPI 300 DPI suitable for large venue projection and printed handouts)
- **Quiet Zone:** 2 modules (guarantees fast camera decoding even under low conference room lighting)
- **Target URL:** `https://sih26025-evidence-hub.vercel.app`
- **Redirection Logic:** Static direct HTTPS link (no intermediary tracking redirects; zero expiration risk)
