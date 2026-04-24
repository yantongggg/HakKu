<p align="center">
  <img src="https://dummyimage.com/1300x260/0a0a0a/00eaff&text=HakKu+Kiosk+Prototype" width="100%">
</p>

<h1 align="center">HakKu — AI-Powered Zero-Trust Eligibility Kiosk</h1>

<h3 align="center">
HakKu is a zero-trust eligibility platform powered by Google Gemini AI that lets citizens instantly discover government services they already qualify for — without exposing personal data.
</h3>

<p align="center">
  <img src="https://img.shields.io/badge/build-passing-00c853?style=flat-square">
  <img src="https://img.shields.io/badge/AI-Google%20Gemini-4285F4?style=flat-square">
  <img src="https://img.shields.io/badge/Track%202-Citizens%20First-ff6d00?style=flat-square">
  <img src="https://img.shields.io/badge/demo-prototype-blue?style=flat-square">
  <img src="https://img.shields.io/badge/license-MIT-yellow?style=flat-square">
</p>

---

# 📌 Overview

**HakKu** (Malay: "My Right") is a **Proactive Eligibility Wallet** that fixes Malaysia's biggest subsidy problem — eligibility doesn't equal receiving. Millions of citizens qualify for support but miss out due to forms, scattered systems, and scams.

HakKu combines **MyDigital ID steganographic QR verification**, **Soulbound Eligibility Tokens (SETs)**, and a **zero-trust security architecture** to instantly verify eligibility **without exposing any personal data**.

It consolidates verified eligibility attributes — **B40**, **student**, **senior citizen**, **STR-related status** — into a single secure wallet, then automatically matches citizens to services they qualify for.

**No applications. No repeated uploads. No fraud. HakKu makes benefits find the people.**

---
## 🧩 Problem Statement

In Malaysia, a critical gap exists in the subsidy and public service ecosystem:  
**eligibility does not equal access.**

Millions of citizens—especially **B40 communities, students, and senior citizens**—qualify for government assistance (e.g., STR, PTPTN, JKM support), yet many never receive it due to:

- 🧾 **Complex application processes** requiring repeated form submissions  
- 🏢 **Fragmented systems** across multiple government agencies  
- 📉 **Low awareness** of available benefits and eligibility status  
- ⚠️ **Rising scams and fraud** targeting vulnerable populations  

As a result:
- Government subsidies are **underutilized or misallocated**  
- Eligible citizens are **excluded from essential support**  
- Trust in digital public services is **weakened**  

### 🎯 Core Problem

> **Malaysia does not lack subsidies—it lacks a secure, unified, and proactive way to deliver them to the right people.**

HakKu addresses this by transforming **passive eligibility into proactive access**, ensuring that benefits reach the citizens who are entitled to them—securely, instantly, and without friction.

# 🌍 SDG Alignment

HakKu is built under **Track 2: Citizens First (GovTech & Digital Services)** and aligns most strongly with:

## 🟣 SDG 16: Peace, Justice & Strong Institutions

HakKu strengthens digital governance by making public service delivery **transparent, secure, and citizen-centric**.

### 🔐 Transparent & Trustworthy Systems
HakKu implements a **zero-trust architecture** with privacy-preserving verification (MyDigital ID + steganographic QR), ensuring:
- No exposure of personal data  
- Tamper-proof eligibility validation  

### 🛡️ Fraud & Leakage Prevention
By leveraging **Soulbound Eligibility Tokens (SETs)**:
- Eligibility cannot be transferred or forged  
- Only verified citizens can access benefits  
- Reduces scams, fake claims, and middlemen abuse  

### ⚖️ Equal Access to Government Services
HakKu removes traditional barriers such as:
- Complex application processes  
- Fragmented systems across agencies  

Instead, it provides:
- Automatic eligibility matching  
- Instant verification with no forms required  

### 🏛️ Strengthening GovTech Infrastructure
HakKu acts as a **unified eligibility layer**:
- Enables interoperability across ministries  
- Supports real-time verification  
- Scales as national digital infrastructure  

# 🤖 AI Features — Powered by Google Gemini

All 10 AI features are **verified working** and call real AI endpoints. Only anonymized Soulbound Eligibility Tokens (SETs) are sent to the AI — **no IC numbers, names, or addresses are ever exposed.**

| # | Feature | Where | What It Does |
|---|---------|-------|-------------|
| 1 | **AI Eligibility Chatbot** | Eligibility Wallet → round AI button | Natural language Q&A with grounded Malaysian benefit amounts (RM values) |
| 2 | **AI-Ranked Service Discovery** | Eligible Services screen | Gemini ranks services by relevance, urgency, and approval likelihood |
| 3 | **AI Streaming Narration** | Processing Screen | Real-time 4-step narration during service activation |
| 4 | **"What's Next?" Advisor** | Success Screen | After activation, recommends the optimal next service |
| 5 | **Explain This Token** | Student Detail, B40 Detail | On-demand AI explanation of what a token means and how it was verified |
| 6 | **Benefit Calculator** | PTPTN Detail, FlySiswa Detail | AI-powered benefit estimation with official Malaysian amounts |
| 7 | **QR Error Explainer** | QR Scanner Screen | Converts scan errors into friendly, actionable guidance |
| 8 | **Application History Insights** | Application History Dashboard | Finds missed benefits and estimates annual savings |
| 9 | **Crisis/Flood Relief Agent** | Welcome Screen → Crisis Relief | District-aware relief guidance with official programs (BWI, JKM, NADMA) |
| 10 | **Judge Demo Mode** | Welcome Screen → Judge Demo | Skip authentication, pre-load test citizen, runtime API key override |

### AI Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    HakKu AI Architecture                      │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  Browser (React)                                             │
│  ┌──────────────────────┐    ┌──────────────────────┐       │
│  │  AI Client Functions  │───▶│  /api/ai/* endpoints  │       │
│  │  (src/ai/client.ts)  │    │  (vite.config.ts)     │       │
│  └──────────────────────┘    └──────────┬───────────┘       │
│                                          │                   │
│  Vite Dev Server                         │                   │
│  ┌───────────────────────────────────────▼──────────────┐   │
│  │  AI Gateway Plugin                                    │   │
│  │  • System prompt: zero-trust + Malaysian context      │   │
│  │  • 10 specialized endpoints                           │   │
│  │  • Grounded benefit data (17 official RM amounts)     │   │
│  └───────────────────────────────────────┬──────────────┘   │
│                                          │                   │
│  Google Gemini 2.0 Flash REST API        ▼                   │
│  generativelanguage.googleapis.com                           │
│                                                               │
│  Privacy: Only SET tokens sent. Never PII.                   │
└──────────────────────────────────────────────────────────────┘
```

---

# 🔒 Security Features (Verified Working)

### 1. QR Steganographic Verification
- Real camera access via `getUserMedia` + jsQR library
- HMAC-SHA256 fingerprint hidden in QR error-correction blocks
- Timestamp-based replay attack prevention (60-second window)
- Prevents fake kiosk spoofing and QR cloning

### 2. QR Code Generation with Steganography
- `/run/generate-qr` endpoint generates QR codes with embedded hidden data
- 32-bit timestamp + 32-bit HMAC fingerprint in error-correction area

### 3. BB84 Quantum Key Distribution Simulation
- Full implementation of BB84 protocol (`src/backend/bb84.js`)
- Eavesdrop detection via QBER threshold (11%)
- Generates shared cryptographic keys
- Demonstrates quantum-safe key exchange

### 4. Token Obfuscation
- Double-layer protection: XOR encryption + ROT13 rotation
- Prevents standard JWT recognition tools from parsing tokens

### 5. Zero-Trust Architecture
- Identity–eligibility separation: kiosk never sees IC numbers
- Only hashed IDs and SET tokens flow through the system
- No data persistence on kiosk — session-based only

---

# 🔄 Complete User Journey

```
Welcome Screen
    │
    ├── Insert MyKad ──┐
    │                   ├── Verify Identity
    └── Scan QR Code ──┘         │
                                  ▼
                        Eligibility Wallet
                        (Student, B40, Regional tokens)
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼               ▼
              AI Chatbot    View Services    Check Application
                              │                   │
                              ▼                   ▼
                        Service Details    History + AI Insights
                              │
                              ▼
                        Consent Screen
                              │
                              ▼
                     Processing (AI Narration)
                              │
                              ▼
                    Success + AI "What's Next?"
                              │
                              ▼
                         Auto Logout
```

---

# 📊 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite 6 |
| AI Model | Google Gemini 2.0 Flash |
| AI Backend | Vite Dev Middleware (10 endpoints) |
| Styling | Tailwind CSS 4 |
| QR Scanning | jsQR + WebRTC Camera |
| Security | HMAC-SHA256 Steganography, BB84 QKD, XOR+ROT13 Obfuscation |
| Icons | Lucide React |
| Identity | MyDigital ID steganographic QR |

---

# 🚀 Quick Start

```bash
# 1. Clone and install
git clone https://github.com/yantongggg/HakKu && cd hakku
npm install

# 2. Add your Gemini API key
echo "GEMINI_API_KEY=your_key_here" > .env
echo "GEMINI_MODEL=gemini-2.0-flash" >> .env

# 3. Run
npm run dev
# Access at http://localhost:3000
```

### Judge Demo Mode
Click **"Judge Demo"** on the Welcome Screen to skip authentication and explore the full wallet experience with a pre-loaded test citizen (B40 + Student + Regional tokens).

To enable AI features, provide a Gemini API key either via `.env` or through the Judge Demo modal.

---

# 📁 Project Structure

```
hakku/
├── src/
│   ├── ai/
│   │   └── client.ts              # AI client (10 endpoint wrappers)
│   ├── components/
│   │   ├── WelcomeScreen.tsx       # Landing page (MyKad + QR login)
│   │   ├── QRScannerScreen.tsx     # Camera QR scanner + steganography
│   │   ├── EligibilityWallet.tsx   # SET token wallet display
│   │   ├── EligibleServices.tsx    # AI-ranked service matching
│   │   ├── ProcessingScreen.tsx    # AI streaming narration
│   │   ├── SuccessScreen.tsx       # AI "What's Next?" advisor
│   │   └── ai/
│   │       ├── AIAssistantPanel.tsx    # Full-screen AI chatbot
│   │       ├── BenefitCalculatorPanel.tsx
│   │       ├── CrisisReliefPanel.tsx
│   │       ├── ExplainTokenPanel.tsx
│   │       ├── HistoryInsights.tsx
│   │       ├── NextActionAdvisor.tsx
│   │       └── QRErrorExplainer.tsx
│   ├── backend/
│   │   ├── bb84.js                # BB84 QKD simulation
│   │   └── obfuscator.js         # JWT XOR+ROT13 obfuscation
│   ├── contexts/
│   │   └── AppProvider.tsx        # App state + test citizen data
│   └── main.tsx
├── vite.config.ts                 # AI Gateway (10 endpoints + QR gen)
├── qr.html                       # Standalone QR verifier page
└── index.html
```

---

# 🎥 Demo

[Watch the Demo Video](https://youtu.be/mvm-39UX7D8)

---

# Architecture

https://hakku-security-architecture.tiiny.site/

---

# 📄 License

MIT License

---

**Built with ❤️ for Malaysians — HakKu: "Ini Hak Ku" (This is My Right)**
