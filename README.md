## GigShield 🛡️

## AI-Powered Parametric Income Insurance for Gig Delivery Workers
📌 Overview

GigShield is an AI-powered parametric micro-insurance platform designed to protect gig economy delivery workers from sudden income loss caused by environmental disruptions and platform outages.

Delivery partners working for quick-commerce platforms such as Blinkit and Zepto often face unpredictable income due to rain, extreme heat, pollution, or temporary service outages.

GigShield addresses this gap by providing affordable weekly insurance with automatic payouts triggered by real-time environmental and operational data.

Unlike traditional insurance systems that require manual claim submissions and verification, GigShield uses parametric triggers and AI models to automatically calculate risk and release compensation within minutes.

🚨 Problem Statement

India’s gig economy employs over 12 million delivery workers, many of whom rely on daily order volume for their primary income.

However, multiple factors frequently disrupt their earning potential:

Risk Factor	Impact on Workers
Heavy rainfall	Reduced delivery demand
Extreme heat	Health risks and shorter working hours
Poor air quality	Unsafe working conditions
Platform outages	Sudden loss of orders
Curfews / restrictions	Inability to work

Despite these risks, there is currently no insurance product that protects gig workers from income loss due to such disruptions.

GigShield aims to fill this gap with a data-driven, automated insurance platform designed specifically for gig workers.

💡 Proposed Solution

GigShield provides low-cost weekly insurance coverage to delivery partners.

Key features include:

• AI-driven premium calculation
• Real-time monitoring of environmental and platform conditions
• Automatic payout when trigger conditions are met
• Mobile-first onboarding through messaging platforms
• Analytics dashboard for administrators

The system ensures that workers receive rapid financial assistance without complex claims processes.

👤 User Persona
Delivery Partner Profile

Name: Raju Kumar
Age: 26
Occupation: Delivery Partner
Platform: Blinkit
Location: Hyderabad

Attribute	Details
Average working hours	10–14 hours/day
Average earnings	₹100–₹120 per hour
Weekly payout cycle	Monday
Device	Low-end Android smartphone
Digital literacy	Basic smartphone usage
Example Scenario

During a heavy rainfall event:

Expected daily earnings: ₹500
Actual earnings: ₹150

Loss incurred:

₹350

GigShield compensates 70% of income loss.

Payout = ₹350 × 0.70
Payout = ₹245

The worker receives ₹245 instantly via UPI.

🔄 System Workflow
1️⃣ Worker Registration

Delivery partners enroll through WhatsApp chatbot or web form.

Registration requires:

Name

City

Platform

Average working hours

Payment details

2️⃣ Weekly Premium Collection

Premium payments are processed through Razorpay using UPI autopay.

Typical weekly premium range:

₹19 – ₹95
3️⃣ Real-Time Trigger Monitoring

GigShield continuously monitors multiple external data sources.

Weather data:

India Meteorological Department

Air quality data:

Central Pollution Control Board

Platform activity indicators such as order volume are also analyzed.

4️⃣ Automatic Payout

If predefined conditions are satisfied:

Income loss is estimated

Payout amount is calculated

Funds are transferred instantly via UPI

Typical payout time:

< 15 minutes
💰 Weekly Premium Model

GigShield uses a risk-based premium calculation model.

The weekly premium is determined using the following formula:

Weekly Premium =
Base Premium × Zone Risk × Seasonal Risk × Activity Score
Factors Explained
Factor	Description
Base Premium	Minimum insurance cost
Zone Risk	Weather risk level of city
Seasonal Risk	Increased risk during monsoon/summer
Activity Score	Worker’s delivery frequency
Example Calculation
Base Premium = ₹25
Zone Risk = 1.3
Season Risk = 1.4
Activity Score = 1.1
Weekly Premium = 25 × 1.3 × 1.4 × 1.1
Weekly Premium ≈ ₹50

This ensures affordable pricing while maintaining sustainability of the insurance pool.

⚡ Parametric Trigger Model

GigShield uses parametric insurance triggers, which means payouts are automatically activated when specific measurable conditions occur.

This removes the need for manual claims and accelerates compensation.

Trigger Type	Condition	Duration
Rainfall	>50 mm/hour	45 minutes
Heatwave	Temperature >43°C	2 hours
Air Pollution	AQI >300	3 hours
Platform Outage	Orders <5% of normal volume	90 minutes

Once these conditions are verified using trusted data sources, the payout system is triggered automatically.

🤖 AI / Machine Learning Integration

GigShield integrates multiple machine learning components to optimize pricing, risk detection, and fraud prevention.

1️⃣ Premium Prediction Model

Algorithm:

XGBoost

Purpose:

Predict optimal weekly premium based on worker activity and environmental risk factors.

2️⃣ Earnings DNA Model

Creates a personalized earnings profile for each worker.

Inputs include:

Historical earnings

Working hours

Order density

City demand patterns

Used to calculate expected income and payout value.

3️⃣ Zone Trust Score (ZTS)

A validation model that confirms trigger authenticity using multiple data signals.

Inputs:

Weather reports

Worker density

Order drop analytics

4️⃣ Fraud Detection

Algorithm:

Isolation Forest

Detects suspicious behaviors such as:

Fake trigger attempts

Manipulated activity data

Duplicate insurance claims

📱 Platform Architecture

GigShield follows a hybrid architecture combining mobile accessibility and web analytics.

Worker Interface

Primary interface:

WhatsApp

Reasons:

• Works on low-end smartphones
• No app installation required
• High user familiarity
• Fast onboarding

Admin Interface

Admin dashboard built using React.

Features include:

• Worker enrollment analytics
• Real-time trigger monitoring
• Risk heat maps
• Payout management
• Fraud alerts

🛠 Technology Stack
Layer	Technology
Frontend	React
Backend	Node.js + Express
Database	MySQL
AI Models	Python (Scikit-Learn, XGBoost)
Messaging	WhatsApp Cloud API
Payments	Razorpay
Deployment	Cloud Infrastructure
📂 Repository Structure
GigShield
│
├── docs
│   └── presentation.html
│
├── data
│   ├── partners.csv
│   └── triggers.csv
│
├── prototype
│   └── backend
│       ├── server.js
│       └── package.json
│
├── api-docs
│   └── endpoints.md
│
└── README.md
📊 Sample Data
Partners Dataset
partner_id,name,platform,city,zone,plan_tier,premium
P001,Raju Kumar,Blinkit,Hyderabad,Kondapur,Standard,45
P002,Priya Sharma,Zepto,Bengaluru,Koramangala,Standard,52
P003,Amit Singh,Blinkit,Delhi,Noida,Premium,78
P004,Suresh Reddy,Zepto,Hyderabad,Gachibowli,Basic,28
Trigger Events Dataset
date,zone,type,intensity,zts,payouts_triggered
2026-03-10,Kondapur,rain,58mm,84,127
2026-03-11,Koramangala,aqi,310,91,89
📈 Financial Projection

Assuming 50,000 enrolled delivery partners:

Metric	Value
Average weekly premium	₹45
Annual revenue	₹11.7 Crore
Expected payout ratio	65%

This ensures financial sustainability while maintaining affordable coverage.

🚀 Key Innovations

GigShield introduces several unique features:

• First income insurance designed specifically for gig delivery workers
• Parametric trigger-based payouts for rapid compensation
• AI-driven premium pricing
• Earnings DNA personalization model
• Zone Trust Score for trigger validation
