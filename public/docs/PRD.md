# Product Requirements Document (PRD)
## Ashok Leyland Lucknow Plant — Interactive 3D Scrollytelling Internship Report

**Author:** Sahaj Pharkya (B.Tech Production & Industrial Engineering, BIT Mesra, Ranchi)  
**Training Period:** 5 December 2026 – 30 December 2026  
**Guide:** Mr. Bhawani Shankar Mathuria (Ashok Leyland) | **HR Coordinator:** Ms. Anuradha Singh  
**Primary Exposure:** Bus Manufacturing – Trim Line  

---

### 1. Product Vision & Mandate
Transform the 40-page `Ashok_Leyland_Consolidated_Internship_Report_FINAL.pdf` into a production-grade, mobile-responsive interactive 3D web application with **zero content omission**. Every stage, CTQ parameter, torque specification, flash-off time, tool/consumable, supplier, KPI, regulatory rule, continuous improvement project, and shop-floor flow from the report is rendered in an architectural Black & White Engineering Blueprint Grid UI backed by a live, conveyor-style Three.js 3D bus assembly scene.

### 2. Core User Flows & Information Architecture
1. **Hero Landing:** Full-bleed dark CAD blueprint grid (`#0A0A0B`) with the 3D bus transitioning from wireframe to solid metallic/clearcoat finish, report metadata strip, and `Explore Report ↓` CTA.
2. **Sticky 4-Tab Navigation Bar** (with hover/tap dropdown menus):
   - **Tab 1 — About AL (Section 1):** Company profile (Est. 1948, Chennai, Hinduja Group, 50+ countries, *"Transforming lives through mobility"*, *"Koi Manzil Door Nahin"*, *"Aapki Jeet. Hamari Jeet."*), Lucknow greenfield plant (Sarojini Nagar, >70 acres, inaugurated 9 Jan 2026, ~2,500 buses/yr initial / 5,000/yr phased, solar/LED/battery logistics/zero-discharge/digital torque traceability), 8 Manufacturing Systems (MPAS layered architecture, AMRs, IoT Chassis Line, CNC Plywood & Fibre-Laser, Electric Heat Stretcher, Conveyorised Robotic Paint Line, AR, CNC Cubing Fixture), Bus-Body Material Composition table (with AFR/PPGI/FRP/ABS notes), and 9 Noted Suppliers + FIFO store discipline.
   - **Tab 2 — My Department: Trim Line (Section 2):** Overview strip (5m–15m, EV/ICV/MDV/Double-decker, 4 buses/shift, 2,500/yr, 8 physical stages + Stage 9 CTQ, 90 headcount), Interactive Trim Line Tool Rack (all 11 tools/consumables with chemical/PPE safety & CTQ notes), Stages 1–9 Interactive 3D Scrollytelling (with full CTQ tables, inspection methods, process understanding, and source numbering clarifications), Downstream Quality Checkpoints (Trim Quality Gate, Shower Test, PDI, Executive Handover) + Quick-Ref CTQ Matrix, 12 Continuous Improvement Projects (Before/After toggle cards filterable by Q/C/D/M-Kaizen & 5S/EHS), and Trim Line Improvement Proposals A (Spring-Loaded Retractable Pneumatic Hose Reel) & B (Automatic Power Cut-Off for Selected Electrical Tools).
   - **Tab 3 — My Learnings: Operational Excellence (Section 3):** BECC visual management boards, Interactive Time-Loss Waterfall Visualizer (TEEP / OOE / OEE / PEE with formulas & definitions), Safety & Quality KPIs (Reportable, Non-reportable, Near-miss, First-aid, VPRC, DPTV, Field issues, POH cost, DPV, Customer gate defects), Kaizen (Q/C/D/M + Kaizen Ambassadors) & 5S (Seiri–Shitsuke), ALPS 5-Pillar Plant Head Objectives Board (FY26 Actual vs FY27 Targets: Chassis DPV 12.6→5, Fully Built Bus DPV 85→30, ALVES 250, VPRC 4), Nalanda Training Centre note, and Interactive CMVR & AIS Compliance Matrix (MV Act 1988, Rule 93 dimensions, Rule 125C, AIS-052 Rev.1, AIS-153, AIS-063, AIS-119 Rev.1, Accessibility, GVW/axle-load impact).
   - **Tab 4 — Other Departments: Plant Flow (Section 4 + Appendix):** True physical manufacturing sequence:
     - **Shop 1 (Fabrication & Body Shell):** Machine Shop (10 ops) → Frame Assembly (Stages 1–5) → Structure Line (4 ops) → Panel Line (7 ops)
     - **Shop 2 (Chassis, Paint & Trim):** Chassis Assembly Line (9 stages) → Paint Line (strictly BEFORE Trim Line: Prep 01/02, Robotic Booth, Baking Oven 01 EV 55°C/55m & Diesel 80°C/30m, Cooling Booth ≥15m, Top Coat Booth) → Trim Line link
     - **Shop 3 (VTS — Vehicle Testing Shop):** Stages 01–04 (Air leak & wheel alignment, Lock-to-lock & smoke test, MBT & ABS calibration, Chassis PDI / Quality Gate)
     - **End-to-End Flow & Appendix:** Department connection diagram, Consolidated Quick-Ref Specifications, 8 Source Clarifications, Hose-Reel QR Reference, References `[R1]`–`[R16]`, Declaration & Acknowledgement.

### 3. Non-Functional Requirements
- **Visual Design:** Matte-black (`#0A0A0B`) + technical-white (`#F5F5F7`) + 1px CAD coordinate grid; Blueprint Cyan (`#00D4FF`), Safety Amber (`#FFB020`), Signal Green (`#10B981`).
- **Responsiveness:** Mobile-first (`360px+` sticky `42vh` 3D viewport + touch-safe cards below) to Desktop (`1440px+` full-screen pinned 3D canvas with non-obstructing glassmorphic rail).
- **Performance:** 60fps target via DPR clamping (`[1, 1.75]`), instanced/grouped Three.js meshes, and GSAP ScrollTrigger scrubbing.
