# AGRX React Native Application

This repository contains the complete product, design, and technical specifications for the AGRX mobile trading application. It is structured to be used directly by a developer or an AI development agent (e.g., Claude Code) to build the application feature by feature.

## How to Use This Repository

**Step 1 — Read the core documents in order.** Before writing any code, read these five documents in the `/docs` directory:

| Order | Document | What It Covers |
| :--- | :--- | :--- |
| 1 | `01_Project_Manifest.md` | Project goals, core stack, and the numbered build order. |
| 2 | `02_Tech_Spec.md` | Hybrid UI architecture (Unistyles + rn-primitives + Zustand + React Query). |
| 3 | `03_Design_System_Guide.md` | **The definitive guide.** All tokens, shapes, component styles, and layout patterns. |
| 4 | `04_Aesthetic_Shape_Guide.md` | Deep analysis of the reference design and how it maps to our palette. |
| 5 | `05_Component_Library_Spec.md` | **Complete component inventory.** Every primitive, composite, layout, and screen with props. |

**Step 2 — Build the component library first.** Using `05_Component_Library_Spec.md`, build all Tier 0 Primitives, then Tier 1 Composites, then Tier 2 Layouts. This creates the unstyled foundation.

**Step 3 — Follow the build order.** The project is broken into 24 features, each with its own PRD in the `/prds` directory. Build them in the numbered sequence, starting with `P0_Foundation`.

**Step 4 — Implement feature by feature.** For each feature, read the corresponding PRD in full, then implement it according to the design system and tech spec.

## Directory Structure

```
AGRX_Final/
├── README.md                              ← You are here
├── docs/
│   ├── 01_Project_Manifest.md             ← Goals, stack, build order
│   ├── 02_Tech_Spec.md                    ← Architecture & dependencies
│   ├── 03_Design_System_Guide.md          ← Tokens, themes, component styles, layouts
│   ├── 04_Aesthetic_Shape_Guide.md        ← Reference design analysis
│   └── 05_Component_Library_Spec.md       ← Complete component inventory (all tiers)
└── prds/
    ├── P0_Foundation/                     ← Features 01-03
    ├── P0_Core_Trading/                   ← Features 04-08
    ├── P0_Engagement/                     ← Features 09-13
    ├── P0_Growth/                         ← Features 14-16
    ├── P1_Post_Launch/                    ← Features 17-20
    └── EVO_Evolution/                     ← Features 21-24
```
