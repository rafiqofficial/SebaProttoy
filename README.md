# SebaProttoy — আপনার ব্যক্তিগত স্বাস্থ্যসেবা সহযোগী

> **Tagline:** আপনার ব্যক্তিগত স্বাস্থ্যসেবা সহযোগী (চিকিৎসার খরচ জানুন, নিজের চিকিৎসা বুঝুন, স্বাস্থ্য-তথ্য রাখুন নিরাপদে।)  
> **Competition:** Aethermind 2026 — Medical & Healthcare Track  
> **Stage:** Round 1 mockup only. Real backend and AI will be built Dec 11–20.

---

## Team Information

- **Team Name:** SebaProttoy Team
- **Track:** Medical & Healthcare (Aethermind 2026)
- **Maintainer:** SebaProttoy Team

---

## Social Impact & UN SDG Alignment

- **UN SDG 3 — Good Health and Well-Being (Target 3.8: Universal Health Coverage):** Empowers patients and families across Bangladesh with transparent public vs. private diagnostic/surgery cost visibility, clearer hospital bill review, and structured doctor-visit communication.
- **UN SDG 10 — Reduced Inequalities (Target 10.2: Social, Economic & Digital Inclusion):** Bridges the language and information gap with a Bangla-first healthcare interface accessible to patients traveling from district towns to major hospitals.

---

## Round 1 Rulebook Compliance

In strict accordance with the **Aethermind 2026 Official Rulebook (Round 1 — Static Mockup & Documentation)**:

- **Round 1 Mockup Only:** Built strictly as a static frontend UI mockup (**HTML5, CSS3, Vanilla JavaScript**) with zero backend servers, zero databases, zero external API calls, zero build tools, and zero live AI/LLM models. **Real backend and AI will be built Dec 11–20 (Round 3).**
- **Scripted / Sample Data Only:** Hospital lists, diagnostic cost comparisons (`সরকারি বনাম বেসরকারি`), **`নমুনা বিল`** tags, bill discrepancy previews, medical locker records, and **`SebaProttoy Ai`** responses are hardcoded/scripted UI mockup previews.
- **Offline Voice Input Prototype (Zero Speech API Calls):** Microphone buttons in the Doctor Visit Assistant and AI bar demonstrate the Round 1 UI interaction using **offline pre-written sample transcripts only** (`SpeechRecognition` external audio capture is intentionally disabled in Round 1 so no audio is sent to external servers; optional voice readout uses only the browser's built-in local `speechSynthesis` preview). **Real Bangla speech AI will be built in Round 3.**
- **Privacy & Password Notice:** The top **`ডেমো মোড`** banner and Login/Sign Up dialogs explicitly state: **"Please do not enter real passwords or personal info."** Demo auth uses client-side mockup state only.
- **Open-Source License:** Released under the **MIT License** (see [`LICENSE`](./LICENSE)).
- **AI Tool & Asset Disclosure (Section 7.2):**
  - **Code & UI Prototyping:** Built with coding and prototyping assistance from **Google AI Studio (Gemini)** for authoring, structuring, and refining the static HTML5, CSS3, Vanilla JavaScript UI mockup, Bangla layout styling, and documentation.
  - **Generated Visual Asset:** The sample user avatar (`assets/images/user-avatar.jpg`) is an AI-generated demo portrait created during prototyping and explicitly labeled in-app as `AI-তৈরি নমুনা`.
  - **Typography:** Loads `Plus Jakarta Sans` and `Tiro Bangla` via Google Fonts `<link>`, paired with `Times New Roman` for the English `SebaProttoy` wordmark.

---

## Core UI Mockup Flows Demonstrated

1. **Topbar Controls & Mockup Auth (`Login`, `Sign Up`, `Logout`):** Search preview across mockup modules, click-sound toggle (`On/Off`), Light/Dark mode toggle, notifications, and demo-only Login / Sign Up (Name, Blood Group, District, Phone, Sample Password) / Logout UI dialogs.
2. **চিকিৎসার খরচ খুঁজুন (Public vs. Private Comparison):** District and test/surgery filter displaying **`সরকারি হাসপাতাল`** (left) vs. **`বেসরকারি হাসপাতাল`** (right) sample cost ranges with **`নমুনা বিল`** tags and total hospital count badges.
3. **হাসপাতালের বিল পরীক্ষা (Bill Preview Mockup):** Sample file selection, mobile camera trigger (`capture="environment"`), and **`ক্যামেরা স্ক্যান প্রিভিউ`** illustrating bill mismatch alerts vs. verified totals.
4. **ডাক্তার ভিজিট সহকারী (Before & After Visit Prototype):** Symptom checklist, offline sample voice input prototype, structured doctor summary, and post-visit follow-up preview.
5. **আমার মেডিকেল ফাইল (Medical Locker Mockup):** Sample dated lab reports, allergy alert strip, local upload preview modal, and report Q&A tabs.
6. **SebaProttoy Ai (`স্মার্ট টুলস` — Round 1 UI Preview):** Scripted demo assistant UI with quick chips, **`+ নতুন চ্যাট`**, and **`পূর্বের চ্যাট হিস্ট্রি`** switching (real AI engine planned for Round 3).
7. **ফলো-আপ ও রিমাইন্ডার + জরুরি সহায়তা:** Sample follow-up checklist, emergency hospital directory preview, and `tel:999` / `tel:16263` helpline links.

---

## Static Mockup File Structure

```text
.
├── index.html                   # SebaProttoy Round 1 static UI mockup
├── LICENSE                      # MIT Open Source License
├── README.md                    # Documentation, SDG impact, AI disclosure & static guide
├── css/
│   ├── style.css                # Peacock, Tobacco & Parchment Light/Dark tokens
│   ├── dashboard.css            # Layout, modals, cost comparison & AI preview UI styles
│   └── responsive.css           # Desktop, tablet & mobile responsive rules
├── js/
│   ├── app.js                   # Static UI event bindings
│   ├── dashboard.js             # Sample demo datasets & UI view state
│   ├── components.js            # Escaped HTML template helpers
│   └── logic.js                 # UI mockup filter & preview helpers
└── assets/
    ├── icons/
    │   └── logo.svg             # SebaProttoy vector emblem
    └── images/
        └── user-avatar.jpg      # AI-generated demo profile portrait
```

---

## How to Preview Locally & Deploy (Static Only)

Open `index.html` directly in your browser (or run `python3 -m http.server 3000`), or upload the root static files (`index.html`, `css/`, `js/`, `assets/`, `LICENSE`, `README.md`) to a fresh public GitHub repository and deploy on **Netlify** (Build command blank, Publish directory `.`) or **GitHub Pages**.
