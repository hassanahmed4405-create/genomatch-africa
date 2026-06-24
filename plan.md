# GenoMatch Africa - Implementation Plan

A clean, mobile-first Genotype Compatibility Checker focused on Sickle Cell Disease (SCD) awareness for Nigeria and Africa.

## Scope Summary
- **Core Feature:** Genotype compatibility calculator for options: AA, AS, AC, SS, SC, CC.
- **Results Display:** Risk level banner (color-coded), percentage chance, explanation, and practical advice.
- **Risk Matrix:** Interactive Punnett square summary table.
- **UI/UX:** Nigerian/Pan-African themed, mobile-first, dark/light mode, low-data optimized.
- **Extras:** AI Chat interface (simulated/frontend), "Share as Image" capability, medical disclaimer, "Learn More" section.
- **Tech Stack:** React, Tailwind CSS, Lucide icons, PWA-ready.

## Non-Goals
- Real backend AI (simulated responses for this version).
- Real-time database persistence (client-side only).
- Actual PWA manifest generation (setup structure only).

## Assumptions & Open Questions
- **Genotype Logic:** Standard inheritance patterns for A, S, and C alleles will be used.
- **AI Chat:** Will provide helpful, predefined educational responses or a simple interactive UI since no backend/API is provided.
- **Language:** English first, but structure components to support future i18n (Hausa, Yoruba, Igbo).

## Affected Areas
- **Frontend:** New components for Checker, Results, Matrix, AI Chat, and Header.
- **Assets:** Nigerian flag/SCD icons.
- **Styles:** Tailwind config for Pan-African color palette and dark mode.

---

## Ordered Phases

### Phase 1: Foundation & Styling
- Setup color palette (Nigerian Green, Pan-African accents).
- Configure responsive layout and dark mode.
- **Owner:** `frontend_engineer`

### Phase 2: Logic & Core Checker
- Implement genotype compatibility logic (Punnett square calculations).
- Create the selection UI (Dropdowns + Button).
- **Owner:** `frontend_engineer`

### Phase 3: Results & Risk Matrix
- Build the Risk Level banner and result details component.
- Create the interactive Risk Matrix table.
- **Owner:** `frontend_engineer`

### Phase 4: Extras (AI Chat, Share, Learn More)
- Implement the "Ask AI" floating UI (simulated).
- Add the "Share as Image" feature (using `html-to-image` or similar if available, or a clean print-friendly layout).
- Add medical disclaimer and "Learn More" content.
- **Owner:** `frontend_engineer`

### Phase 5: Polishing & PWA Prep
- Optimize for mobile connectivity (lightweight assets).
- Finalize accessibility and localization-ready text structures.
- **Owner:** `quick_fix_engineer`

---

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build core UI, logic, and results display.
2. quick_fix_engineer — Polish UI, fix typos, and ensure PWA readiness.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** 
  - Create the main `GenoMatch` app structure in `src/App.tsx` or new components.
  - Implement genotype logic for (AA, AS, AC, SS, SC, CC).
  - Use `lucide-react` for icons.
  - Implement the "Ask AI" drawer/modal and the "Risk Matrix".
  - Ensure the UI uses the requested color scheme (Green, Yellow, Red) and Nigerian flag motifs.
- **Files:** `src/App.tsx`, `src/components/*`
- **Depends on:** none
- **Acceptance criteria:** App calculates compatibility correctly; UI is responsive and follows the theme; results show percentage risk and advice.

### 2. quick_fix_engineer
- **Phases:** 5
- **Scope:** 
  - Review all text for medical accuracy (as per prompt).
  - Ensure dark/light mode transitions are smooth.
  - Verify mobile responsiveness on small screens.
  - Add PWA meta tags to `index.html`.
- **Files:** `index.html`, `src/App.tsx`, `src/index.css`
- **Depends on:** frontend_engineer
- **Acceptance criteria:** No UI glitches; meta tags present; contrast ratios are good for readability.

**Do not dispatch:** supabase_engineer
