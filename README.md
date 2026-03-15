text
# GigShield 🛡️

**AI-Powered Parametric Income Insurance**  
*For Zepto & Blinkit Delivery Partners*

[![Phase 1](https://img.shields.io/badge/Phase%201-✅%20COMPLETE-brightgreen)](https://github.com/yourusername/gigshield)
[![Hackathon](https://img.shields.io/badge/Hackathon-Ready-38bdf8)](https://github.com/yourusername/gigshield)

---

## 🎯 **Problem**

**1.2 crore gig workers** lose **20-30% income** to weather/AQI/curfews/app outages. **No insurance protects lost wages**.

**GigShield:** ₹45/week → **70% income replacement** in **15 minutes**.

---

## 👤 **Persona: Raju (26, Blinkit, Hyderabad)**
Daily: 10-14hrs | ₹102/hr | Weekly Pay Mondays
Risks: Rain(₹700 loss), AQI, App crashes
Tech: WhatsApp (Hindi), low-end Android

text

**Scenario:** Rain Tuesday → **₹357 lost** → GigShield pays **₹238** instantly.

---

## 🔄 **Workflow**
3min WhatsApp Signup → ₹45 Mon debit → Auto protection
Real-time: IMD/CPCB APIs → ZTS>70 → UPI payout

text

---

## 💰 **Weekly Premiums**
Formula: P_base(25) × Zone × Season × History × Activity
Basic: ₹19-35 | Standard: ₹35-60 | Premium: ₹60-95
Payout: EarningsDNA × 70% × HoursLost

text

---

## 🎯 **Triggers**
| Type | Threshold | Duration |
|------|-----------|----------|
| Rain | >50mm/hr | 45min |
| Heat | >43°C | 2hrs |
| AQI | >300 | 3hrs |
| **App Crash** | Orders<5% | 1.5hr peak |

---

## 📱 **Platform: WhatsApp + React**
Partners: WhatsApp (zero friction)  
Admins: React dashboard (analytics/maps)

---

## 🧠 **AI/ML (4 Models)**
1. **XGBoost**: Premium calculator
2. **Earnings DNA**: Personalized payouts
3. **Zone Trust Score**: Trigger validation
4. **Isolation Forest**: Fraud detection

---

## 🛠 **Tech Stack**
WhatsApp API | Node.js | React | MySQL | Razorpay | IMD/CPCB APIs

text

**4-Week Plan:** Foundation → AI → Triggers → Dashboard

---

## ✨ **Unique**
- **App outage insurance** (world first)
- Earnings DNA personalization
- Zone Trust Score validation

## 📊 **Financials Y1**
50K partners = **₹11.7Cr revenue** | 65% loss ratio

---
**Phase 1 Submission: M. Vaishnavi Sai (RA2411003010949)** | Mar 20, 2026
📄 /LICENSE
text
MIT License
Copyright (c) 2026 M. Vaishnavi Sai

Permission is hereby granted... (standard MIT text)
📄 /.gitignore
text
node_modules/
.env
*.log
.DS_Store
__pycache__/
*.pyc
3. DOCS FOLDER
📁 /docs/
/docs/presentation.html (Single HTML file - copy from canvas)

text
<!DOCTYPE html>
<!-- Paste the 22-slide HTML presentation from earlier -->
/docs/video-slides.html (12 background slides)

text
<!DOCTYPE html>
<!-- Paste the background slides HTML from earlier -->
4. DATA FOLDER (Realistic Samples)
📄 /data/partners.csv
text
partner_id,name,platform,city,zone,plan_tier,premium
P001,Raju Kumar,Blinkit,Hyderabad,Kondapur,Standard,45
P002,Priya Sharma,Zepto,Bengaluru,Koramangala,Standard,52
P003,Amit Singh,Blinkit,Delhi,Noida,Premium,78
P004,Suresh Reddy,Zepto,Hyderabad,Gachibowli,Basic,28
📄 /data/triggers.csv
text
date,zone,type,intensity,zts,payouts_triggered
2026-03-10,Kondapur,rain,58mm,84,127
2026-03-11,Koramangala,aqi,310,91,89
5. PROTOTYPE FOLDER (Minimal Working Code)
📁 /prototype/backend/package.json
json
{
  "name": "gigshield-api",
  "version": "1.0.0",
  "scripts": {"start": "node server.js"},
  "dependencies": {"express": "^4.18.0"}
}
📄 /prototype/backend/server.js
javascript
const express = require('express');
const app = express();

app.get('/api/premium/P001', (req, res) => res.json({premium: 45}));
app.get('/api/trigger/kondapur', (req, res) => res.json({zts: 84, payout: 238}));

app.listen(3000, () => console.log('GigShield API @ localhost:3000'));
📄 /prototype/README.md
text
## Run Demo
cd prototype/backend
npm install
npm start

Visit: http://localhost:3000/api/premium/P001
6. API DOCS
📄 /api-docs/endpoints.md
text
## Mock APIs (Live)
GET /api/premium/:id → {"premium": 45}
GET /api/trigger/:zone → {"zts": 84, "status": "active"}

## Real Integrations Planned
- IMD Weather API
- CPCB AQI API  
- Razorpay UPI
- WhatsApp Cloud API
🛠 CREATE IN 15 MINUTES
