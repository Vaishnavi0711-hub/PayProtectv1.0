
# GigShield 🛡️

**AI-Powered Parametric Income Insurance Web App**  
*For India's 1.2 Crore Q-Commerce Delivery Partners*

[![Phase 1](https://img.shields.io/badge/Phase%201-✅%20COMPLETE-brightgreen)]()

</div>

---

## 🎯 **Executive Summary**

**Problem:** 1.2 crore gig workers lose **20-30% monthly income** (₹700-900/day) to external disruptions like heavy rain, AQI crises, platform outages, and curfews. **No insurance covers lost wages**.

**Solution:** **GigShield Web App** delivers **parametric income insurance**:
- **₹45/week** → **70% income replacement**
- **Zero paperwork** → **15-minute UPI payouts** 
- **Responsive web app** → **Hindi/Telugu support**
- **AI-powered** → **WhatsApp notifications**

---

## 👤 **Primary Persona: Raju (26)**

| **Attribute** | **Details** |
|---------------|-------------|
| **Role** | Blinkit Delivery Partner, Hyderabad |
| **Routine** | 10-14 hrs/day, 6 days/week |
| **Earnings** | ₹18K-24K/month (**₹102/hr avg**) |
| **Payment** | **Weekly** every Monday |
| **Tech** | Android + **WhatsApp** (Hindi) |
| **Risk** | Rain = **₹357 lost** per rainy afternoon |

**Raju's Reality:** Heavy rain Tuesday = waits 3.5hrs at dark store = **₹0 earned** = **no recourse**.

---

## 📋 **Persona-Based Scenarios**

### **Scenario 1: Heavy Rain (Most Common)**
📅 Tuesday 4PM | IMD: 58mm/hr rainfall
🏪 Raju waits 3.5hrs → ₹357 lost income
⚡ GigShield → Zone Trust Score: 84/100
💰 ₹238 auto-credited to UPI (12 mins)
📱 Web dashboard: "Rain payout completed ✅"



### **Scenario 2: Platform Blackout (Unique)**
📅 Sunday 8PM peak | Blinkit app crashes 2.5hrs

📍 GPS confirms Raju at dark store

⚡ GigShield → Standby: ₹40/hr × 2.5hrs = ₹100

WORLD FIRST: App outage insurance


---

## 🔄 **Web App Workflow**

1️⃣ SIGNUP (45 seconds)
gigshield.in → Aadhaar OTP → Platform ID → UPI → Active

2️⃣ WEEKLY CYCLE
Mon 6AM: ₹45 UPI auto-debit
Dashboard shows: "₹340 protected this week"

3️⃣ REAL-TIME MONITORING
Live zone map → My coverage status → Payout history

4️⃣ INSTANT PAYOUTS
Disruption → ZTS>70 → EarningsDNA calc → UPI transfer



---

## 💰 **Weekly Premium Model**

**Aligned to Monday gig payment cycles via Razorpay UPI Autopay**

Premium = ₹25_base × Zone × Season × History × Activity

Zone Risk: Delhi=1.4 | Bengaluru=1.1 | Hyderabad=1.2
Season Risk: Monsoon=1.3 | Summer=1.2 | Winter=1.0
History: No claims=0.9 | Frequent=1.2
Activity: 6+days/wk=0.95



| **Plan** | **₹/Week** | **Covers** | **Max Payout/Day** |
|----------|------------|------------|--------------------|
| **Basic** | **₹19-35** | Rain+Flood | **₹500** |
| **Standard** | **₹35-60** | **Rain+Heat+AQI** | **₹800** |
| **Premium** | **₹60-95** | **All+Curfew+App** | **₹1,200** |

**Payout Formula:** `EarningsDNA × 70% × DisruptionHours/8`

---

## 🎯 **Parametric Triggers (6 Defined)**

| **Trigger** | **Data Source** | **Threshold** | **Duration** |
|-------------|-----------------|---------------|--------------|
| **🌧️ Heavy Rain** | IMD API | **>50mm/hr** | **≥45min** |
| **🔥 Heatwave** | IMD API | **>43°C** | **≥2hrs** |
| **😷 AQI Hazard** | CPCB API | **AQI>300** | **≥3hrs** |
| **🚨 Curfew** | Govt Alerts | Section 144 | Any duration |
| **📱 App Outage** | Platform API | **Orders<5%** | **≥1.5hr peak** |
| **🌊 Waterlogging** | Maps API | **Roads>60% blocked** | **≥1hr** |

### **Zone Trust Score (ZTS) Anti-Fraud**
ZTS = 25%IMD + 20%AQI + 30%Platform + 15%Traffic + 10%Alerts

70 = Instant payout | 40-70 = 2hr verification | <40 = No payout



---

## 🌐 **Web App Platform Decision**

| **Component** | **Technology** | **Rationale** |
|---------------|----------------|---------------|
| **Partner UI** | **React + Tailwind** | Mobile-first, PWA-capable, offline-first |
| **Admin UI** | **React Dashboard** | Live maps, analytics, fraud monitoring |
| **Backend** | **Node.js + Express** | Real-time APIs, webhook handling |
| **Database** | **MySQL + Redis** | Policies, claims, real-time cache |

**Why Web App (Not Native):**
-  Zero app store friction
-  Works on 2GB RAM phones  
-  Instant updates, no app review
-  PWA = app-like experience
-  Hindi/Telugu localization

---

##  **AI/ML Integration (4 Core Models)**

| **Model** | **Purpose** | **Algorithm** | **Input → Output** |
|-----------|-------------|---------------|-------------------|
| **1. Premium Calculator** | Dynamic pricing | **XGBoost** | Zone+Weather → **₹45/wk** |
| **2. Earnings DNA** | Personalized payouts | Time-series | 8wks data → **₹340/slot** |
| **3. Zone Trust Score** | Trigger validation | Multi-signal | 5 APIs → **ZTS 84/100** |
| **4. Fraud Detection** | Anomaly prevention | **Isolation Forest** | Claims → **FraudScore 0.3** |

---

## 🏗 System Architecture

| **Layer** | **Technology Stack** | **Purpose** |
|-----------|----------------------|-------------|
| **Partner Web App** | React 18 + Tailwind CSS | Worker onboarding and insurance management |
| | Progressive Web App (PWA) | Works on low-end Android devices with offline support |
| | Multilingual Interface | Accessible for diverse gig workers |
| **Admin Dashboard** | React 18 + Recharts | Real-time analytics and monitoring |
| | Zone Heatmap Visualization | Track trigger events and payouts geographically |
| **Backend API** | Node.js + Express | Core application logic and API services |
| | Socket.io | Real-time trigger alerts and monitoring |
| **AI/ML Engine** | Python + Flask | Model serving and prediction APIs |
| | XGBoost | Premium prediction model |
| | Isolation Forest | Fraud detection |
| **Data Sources** | IMD Weather API | Rainfall and temperature monitoring |
| | CPCB AQI API | Air quality monitoring |
| **Database** | MySQL 8 | Partner data, triggers, and payouts |
| | Redis 7 | Real-time caching and event processing |
| **Payments** | Razorpay UPI Autopay | Automated weekly premium collection |
| **Infrastructure** | AWS S3 | Data storage and logs |
| | fly.io | Deployment




---




---

##  **5 Differentiating Innovations**

1. **📱 Platform Outage Insurance** — **World-first** coverage for app crashes
2. **🧬 Earnings DNA Profiling** — Personalized payouts (not flat averages)
3. **🗺️ Zone Trust Score** — Multi-API validation prevents false positives
4. **🌐 PWA Web App** — Zero friction, works offline on low-end phones
5. **📊 Weekly Value Visibility** — Forecast cards build trust even non-claim weeks

---

##  **Financial Model (Conservative Year 1)**

Addressable Market: 1.2 crore gig workers
Phase 1 Target: 50,000 partners (0.4% penetration)

REVENUE: 50K × ₹45/wk × 52wks = ₹11.7 Crore
EXPECTED CLAIMS: 18 disruption days × ₹400 avg × 50K = ₹3.6 Crore
LOSS RATIO: 65% (industry healthy benchmark for parametric)

Scale Potential: 500K partners = ₹117 Crore ARR



---

##  **Regulatory Compliance & Precedents**

 IRDAI Sandbox (2019, 2024) explicitly permits parametric products
 
 Digit Insurance precedent: AQI parametric payouts (Delhi 2025-26)
 
 SEWA Heat Insurance (Rajasthan): IMD temperature triggers working
 
 Nagaland State: Parametric rain insurance successfully deployed
 
Rajasthan Gig Workers Act (2023): Platform insurance mandates



---

## 📁 **Repository Structure**

gigshield/

├── 📄 README.md ← Phase 1 deliverable

├── 📁 docs/

│ ├── presentation.html ← 22-slide deck

│ └── background-slides.html ← Video presentation slides

├── 📁 data/ ← Research datasets

│ ├── partners.csv ← 500 mock partners

│ ├── earnings_history.csv ← 28K earnings rows

│ └── disruption_events.csv ← 200 trigger events

├── 📁 prototype/


│ ├── backend/ ← Working Node.js API
│ │ ├── package.json

│ │ └── server.js
│ └── frontend/ ← React PWA preview

│ └── index.html

├── 📁 api-docs/ ← Integration specs

└── 📄 LICENSE ← MIT License




---



<div align="center">

## 🎯 **GigShield: Because Raju can't control the weather...**

**...but his weekly income deserves protection.**



</div>

---
