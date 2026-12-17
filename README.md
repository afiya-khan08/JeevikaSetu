# JeevikaSetu

**Live Demo:** [https://jeevikasetu.vercel.app](https://jeevikasetu.vercel.app)

## Overview
A multilingual, voice-powered livelihood assessment platform built under the PM-AJAY initiative (SIH26097) to make beneficiary data collection, skill-to-opportunity matching, and livelihood guidance more accessible and inclusive.

---

## How It Works
```mermaid
graph LR
    A(["User\nWeb / Mobile"]) --> B["Voice Assessment\n(UI)"]
    B --> C["Capture Profile\nSkills & Location"]
    C --> D["Firebase &\nCloud Firestore"]
    D --> E[("Opportunity Data\nDemo Records")]
    E --> F["Jobs, Training,\nApprenticeships & Enterprise"]

    style A fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0c4a6e
    style B fill:#ede9fe,stroke:#7c3aed,stroke-width:1.5px,color:#4c1d95
    style C fill:#f1f5f9,stroke:#64748b,stroke-width:1.5px,color:#0f172a
    style D fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f
    style E fill:#f1f5f9,stroke:#64748b,stroke-width:1.5px,color:#0f172a
    style F fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
```

---

## Features
* **Voice-First Assessment:** Captures user details (education, skills, interests, and location) through voice input instead of lengthy forms.
* **Personalized Opportunity Matching:** Connects users with relevant jobs, training programs, apprenticeships, and enterprise opportunities.
* **Livelihood Guidance & Skill Gaps:** Supports career pathways, skill-gap identification, and government scheme discovery.
* **Multilingual & Location-Aware:** Designed for regional languages and local opportunities.

---

## Tech Stack
* **UI / Frontend:** Figma Make, Voice Assessment (UI), Multilingual UI (i18n — in progress)
* **Backend & Database:** Firebase, Cloud Firestore, Firebase SDK *(also noted in feasibility: Supabase + PostgreSQL)*

---

## Quick Start
1. **Clone the repository**
   ```bash
   git clone [https://github.com/your-username/jeevikasetu.git](https://github.com/your-username/jeevikasetu.git)
   cd jeevikasetu
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables & run**
   ```bash
   # Add your Firebase / database configuration keys, then start the dev server
   npm run dev
   ```
   *(Update the run commands to match your project's `package.json` scripts.)*

---

## Notes
* Early-stage prototype built for Smart India Hackathon 2026 (Problem ID: `SIH26097`, Team: `BugVengerss`).
* Current prototype uses dummy/demo opportunity records for concept demonstration, with full development and verified real-data integration planned ahead.
