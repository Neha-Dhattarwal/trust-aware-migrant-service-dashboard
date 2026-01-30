Trust-Aware Migrant Service Dashboard
Administrative Decision Support System Prototype

This project is a high-fidelity Administrative Decision Support System (ADSS) prototype designed for municipal governments and public service authorities.

The system visualizes AI-summarized migrant service interactions while strictly adhering to GDPR privacy regulations and ethical AI principles.
It explores how trust, transparency, and fairness can be embedded directly into the interface of AI-assisted public systems.

🎯 Research Motivation

Public-sector AI systems often face the Inclusion Paradox:

How can governments extract meaningful insights from vulnerable populations without risking surveillance, bias, or privacy violations?

This dashboard demonstrates a trust-aware interface model where:

No raw personal data is persisted

AI decisions are explainable

Fairness is continuously audited, not assumed

🌟 The “One Thing”: Bias Sensitivity Auditor

To address Algorithmic Fairness, the system implements a Bias Sensitivity Auditor inside the Ethics Lab.

🔍 Features

Compares AI accuracy across languages and demographic groups

Highlights statistically significant performance gaps

Simulates fairness audits without exposing sensitive information

🧠 Research Value

Implements Accountability-by-Design: the system audits itself continuously

Demonstrates that ethical AI and administrative efficiency can coexist

🏗 System Architecture

The application follows a Modular Layered Architecture:

View Layer (React 19)
Functional components using useState and useEffect for clean, declarative UI state.

Animation Engine (Framer Motion)
Orchestrates page transitions, micro-interactions, and staggered list animations.

Visualization Layer (Recharts)
High-performance, SVG-based charts with dynamic Light/Dark mode adaptation.

Utility Layer (Tailwind CSS)
Implements a Utility-First design system defined in index.html for consistent styling.

💻 Tech Stack
Technology	Role	Reason
React 19	Frontend Framework	Component-based, highly reactive UI
Tailwind CSS	Styling	Lightweight, fast, supports Dark Mode easily
Framer Motion	Animations	Smooth, accessible web animations
Recharts	Data Visualization	Optimized SVG charts for dashboards
Lucide Icons	Iconography	Lightweight, semantic clarity
TypeScript	Type Safety	Prevents runtime errors, makes the codebase robust
🛡 Privacy & Ethics

The dashboard addresses privacy concerns using three techniques:

K-Anonymity (K=5)
Any demographic segment with fewer than 5 individuals is automatically hidden to prevent re-identification.

Zero-Knowledge Logs
The system processes all data in volatile memory only, ensuring nothing is saved to disk.

Differential Privacy Simulation
Analytics pages simulate the addition of mathematical noise to protect outlier data points.

📱 Responsiveness

The UI is built Mobile-First:

Desktop: 3-column layout with persistent sidebar

Tablet: Collapsed sidebar with icon-only navigation

Mobile: Full-screen drawer menu and stacked data cards for touch-friendly interaction

### Dashboard Overview
![Dashboard Overview](/assets/snapshot-1.png)

### Analytics Page
![Analytics](/assets/snapshot-2.png)

### Ethics Lab – Bias Auditor
![Bias Auditor](/assets/snapshot-3.png)

### Real-Time Interaction Logs
![Interaction Logs](/assets/snapshot-4.png)

### Mobile View
![Mobile Layout](/assets/snapshot-5.png)


🚀 How to Run
Option A: Quick Local Preview

Clone/download the repository

Open a terminal in the project folder

Run:

npx serve .


Open http://localhost:3000 in your browser

Option B: Full Development (Vite + React)

Initialize a React + TypeScript project:

npm create vite@latest . -- --template react-ts


Copy all project files into the src/ directory

Install dependencies:

npm install lucide-react framer-motion recharts


Start the development server:

npm run dev