# Specification

## Summary
**Goal:** Build VastuCheck Pro, a web app that lets users check their property's Vastu compliance in 60 seconds and receive a scored report with improvement tips.

**Planned changes:**
- Landing page with a hero section (headline, subtext, "Start Vastu Analysis" CTA), warm saffron/gold/ivory theme, subtle mandala-inspired decorative motifs, and app logo in the navbar
- Multi-field Vastu input form with nine dropdowns (Property Type, Plot Shape, Main Entrance Direction, Kitchen Direction, Master Bedroom Direction, Bathroom Direction, Pooja Room Direction, North-East Corner Status, Plot Slope Direction) and a "Check Vastu Score" submit button
- Backend Vastu scoring algorithm that assigns +10 (ideal), +5 (neutral), or -10 (negative) per field based on classical Vastu Shastra rules, caps the score 0–100, returns a status label (Excellent Vastu / Good with Minor Corrections / Needs Improvement / Major Vastu Issues), and includes per-field evaluation results
- Result page displaying the total score visually, a color-coded status badge, per-field breakdown, and improvement/correction tips for neutral or negative fields
- Lead capture section below results ("Want a Professional Vastu & Investment Review?") collecting name, phone, and email, persisted in the backend, with a success confirmation message
- Cohesive visual theme: saffron/gold/ivory palette, serif headings, sans-serif body text, card-based layouts, responsive across mobile/tablet/desktop
- Hero background image and app logo served as static assets

**User-visible outcome:** Users can open the app, fill in nine property details, instantly receive a Vastu score out of 100 with color-coded status, per-field tips, and optionally submit their contact details for a professional review.
