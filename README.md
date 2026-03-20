**AI-Powered Parametric Insurance for India’s Gig Workers**
We are focusing on E-commerce delivery(Amazon,Flipkart) gig workers

**Problem Statement:**
Gig workers in India—including food delivery, e-commerce delivery, and quick commerce partners—face unpredictable income loss due to external disruptions such as heavy rainfall, floods, extreme heat, pollution, and sudden zone restrictions. These uncontrollable events reduce their working hours and income, while no existing system provides reliable earnings protection.

**Proposed Solution**:
This project introduces a mobile-based AI-powered parametric insurance platform designed to protect the weekly income of gig workers across E-commerce delivery platforms.

**The system:**
1.Calculates dynamic weekly premiums
2.Monitors real-time environmental and external disruptions
3.Detects income loss automatically
4.Triggers instant payouts without manual claims
5.Applies AI-based fraud detection mechanisms
6.Provides chatbot and voice-enabled support
7.Sends notifications via mobile app and email
8.Supports multi-language accessibility

**Target Users:**
The platform is designed for a wide range of gig workers:
E-commerce delivery agents (Amazon / Flipkart / Others)
The system is platform-agnostic, enabling seamless scalability across different gig ecosystems.

**System Workflow:**
![alt text](image.png)

**Tech stack**
Frontend – React Native – Used to build a cross-platform mobile application with a single codebase, ensuring fast development and smooth user experience on both Android and iOS.

Backend – Node.js – Chosen for its non-blocking, event-driven architecture, which efficiently handles real-time data like weather updates and user activity.

Database – PostgreSQL – Used for storing structured data such as user profiles, policies, transactions, and historical earnings with high reliability.

Maps & Location – Mapbox – Provides customizable and cost-effective location tracking and mapping services for correlating user location with environmental data.

Weather API – OpenWeather API – Used to fetch real-time weather data such as rainfall and temperature, which act as parametric triggers.

Air Quality API – AQI APIs – Used to monitor pollution levels and detect high-risk environmental conditions affecting worker activity.

Chatbot – Dialogflow / Rule-Based Chatbot – Enables user interaction for checking policy status, claims, and updates through conversational support.

Payments – Razorpay (Test Mode) – Used to simulate premium payments and payouts securely during development.

Security – JWT Authentication – Ensures secure user authentication and protects sensitive data from unauthorized access.

Deployment – Render & Vercel – Used for hosting backend and frontend respectively, providing scalable and easy deployment.

Monitoring – Google Analytics – Tracks user behavior and system performance to improve user experience.

AI Model (Risk Scoring) – Random Forest (Scikit-learn) – Used to calculate user risk levels and dynamically determine weekly premiums.

AI Model (Income Detection) – Time-Series Models (Moving Average / Prophet) – Used to detect abnormal drops in earnings based on historical data.

AI Model (Fraud Detection) – Isolation Forest – Identifies unusual patterns such as GPS spoofing or abnormal activity.

AI Model (Fraud Ring Detection) – DBSCAN Clustering – Detects coordinated fraud attacks by identifying groups of users with similar suspicious behavior patterns.

**Premiums are dynamically calculated on a weekly basis using:**
1.Average weekly income
2.Worker category
3.Location-specific risk factors

**Environmental Triggers:**
Heavy rainfall
Flood alerts
Extreme heat
High air pollution levels (AQI)

**Social Triggers:**
Zone closures
Local movement restrictions
These triggers directly impact the worker’s ability to operate and earn income.

**Fraud Detection:**
AI-based validation mechanisms include:
1.GPS and location verification
2.Work activity validation
3.Detection of duplicate or abnormal claims
4.Behavioral anomaly analysis

**Fraud Detection Logic:**
1. Adversarial Defense & Anti-Spoofing Strategy
To address advanced fraud scenarios such as coordinated GPS spoofing attacks, the system incorporates a multi-layered AI-driven defense mechanism that goes beyond basic location verification.
2. Differentiation Strategy
The system distinguishes genuine workers from spoofing actors using behavioral intelligence and multi-signal validation:
**Movement Pattern Analysis**
Detects realistic delivery movement (continuous routes, stops, speed variations) vs static or unnatural location jumps.
**Sensor Fusion Validation**
Combines GPS with device sensors such as accelerometer and gyroscope to verify actual physical movement.
**Work Activity Correlation**
Matches delivery activity (orders accepted, completed, timestamps) with location data.
**Weather Exposure Matching**
Verifies if the worker’s activity aligns with real-world disruption intensity (e.g., reduced orders, slower delivery times).
**Session Consistency Checks**
Identifies anomalies such as sudden location teleportation or repeated identical patterns.

3. UX Strategy for Flagged Claims
To ensure fairness and avoid penalizing genuine workers, the system follows a balanced approach:
**Soft Flagging System**
Claims are marked as "under review" instead of immediate rejection.
**Confidence-Based Decisions**
AI assigns a fraud probability score; only high-risk claims are delayed.
**Fast-Track for Trusted Users**
Workers with strong historical reliability receive faster approvals.
**Transparent Notifications**
Users are informed clearly about claim status and reasons for delays.

4. System Response to Threats
When suspicious activity is detected:
  *Temporarily restrict automated payouts in affected clusters
  *Increase verification thresholds dynamically
  *Alert internal monitoring systems
  *Log cases for model retraining and future prevention
  *Claims without valid disruption events are flagged
     *Location mismatches trigger alerts
     *Repeated abnormal claims increase risk scoring
     *Lack of work attempts during normal conditions is flagged

**Impact:**
**For Gig Workers**
Provides income protection during disruptions
Reduces financial uncertainty
Ensures accessibility through a mobile-first approach
**For Society**
Strengthens the gig economy
Promotes financial inclusion
**For Industry**
Introduces AI-driven parametric insurance solutions
Bridges fintech and gig workforce ecosystems

**Key Innovations:**
Weekly dynamic pricing model
Fully automated, zero-touch claims process
AI-powered fraud detection
Multi-language and voice-enabled interface
Integrated notification alert systems

**REFERENCES**
1. Parametric Insurance for Labor Supply under Climate Change
Link: https://www.povertyactionlab.org/initiative-project/take-and-impacts-parametric-insurance-labor-supply-under-climate-change
Key Insight: Parametric insurance can automatically compensate workers when temperature thresholds are crossed, reducing income loss.

2. Parametric Heat Wave Insurance
Link: https://www.sciencedirect.com/science/article/pii/S2405851323000351
Key Insight: Insurance payouts are triggered using predefined weather conditions like heat intensity and duration, making it fast and automated.

3. Data-Driven Parametric Insurance Framework Using Bayesian Neural Networks
Link: https://arxiv.org/abs/2209.05307
Key Insight: Machine learning models improve accuracy of risk prediction using multiple weather factors.

4. Managing Basis Risk in Weather Parametric Insurance
Link: https://arxiv.org/abs/2409.16599
Key Insight: Proper modeling and diversification can reduce errors between actual loss and payout (basis risk).






