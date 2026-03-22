# Product Requirements Document (PRD): Athen Unisex Gym Website

## 1. Project Overview
A professional, high-conversion website for "Athen Unisex Gym" (Enayam, Tamil Nadu) that leverages Google Maps data to provide accurate location and facility information. The site features a premium "dark vibe" aesthetic and a lead generation system that notifies the owner via WhatsApp.

## 2. Target Audience
- Fitness enthusiasts in Enayam and surrounding areas.
- People interested in modern equipment and supportive personal training.
- Potential leads who want to enquire about membership.

## 3. Key Features
### 3.1. Dynamic Content Integration
- **3D Arena (Digital Twin)**: Interactive 3D gym layout viewer using Three.js.
- **AI Rendered Visions**: High-quality 4K gym renders generated via Gemini 3.1 Flash Image.
- **Google Maps Grounding**: Displays real-time details (5.0 rating, address, hours) fetched from the gym's Google Maps page.
- **Dark Vibe Aesthetic**: A premium, high-contrast UI using deep blacks, yellow accents, and stylized photography inspired by the gym's industrial interior.

### 3.2. Lead Generation & Notifications
- **"Enquire Now" Form**: Captures Name and Phone Number.
- **WhatsApp Notifications**: Automatically redirects users to a pre-filled WhatsApp message addressed to the gym owner.

### 3.3. Sections
- **Hero**: Bold headline with dark atmospheric background.
- **About**: Summarized reviews and ratings from Google Maps.
- **Facilities**: Grid of services (Weight Training, Cardio, etc.).
- **3D Arena**: Interactive 3D layout and AI-generated 4K renders.
- **Gallery (The Arena)**: A curated visual tour with a dark, cinematic feel.
- **Location**: Embedded Map and contact details.
- **Enquiry**: Lead capture form with WhatsApp integration.

## 4. Technical Stack
- **Frontend**: React, Tailwind CSS, Motion (for animations).
- **Backend**: Node.js (Express) for handling form submissions and API integrations.
- **AI**: Google Gemini 2.5 Flash with Google Maps Tool.
- **Icons**: Lucide React.

## 5. Success Metrics
- Successful display of gym data from Google Maps.
- Functional enquiry form.
- Reliable WhatsApp notification trigger.
