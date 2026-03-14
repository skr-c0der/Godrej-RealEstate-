# Godrej Upcoming Bangalore

A modern real estate landing page for **Godrej Upcoming Projects in Bangalore**, built with React, TypeScript, Vite, and Tailwind CSS. It includes an **AI-powered Project Assistant chatbot** powered by **Google Gemini API**.

---

## Screenshots

### Home – Hero & CTAs

![Godrej Upcoming Bangalore – Home](assets/Screenshot_2026-03-14_at_12.13.56_PM-3c4504ca-3777-4101-b3f5-30a488b44fbf.png)

### Overview – The Epitome of Luxury

![Project Overview](assets/Screenshot_2026-03-14_at_12.14.17_PM-c0c1e0ef-a0ad-458a-9ce0-eb11a67b3fa1.png)

### Location & Contact

![Location and Contact](assets/Screenshot_2026-03-14_at_12.14.36_PM-2543049f-1f92-4117-869a-d53c474e922a.png)

### AI Project Assistant (Chatbot)

![Project Assistant Chatbot](assets/Screenshot_2026-03-14_at_12.14.54_PM-76df2637-b56d-41f0-bbd1-54ca5bfe7c1b.png)

The **Project Assistant** chatbot helps visitors with floor plans, amenities, pricing, and location. It is powered by **Google Gemini** and uses a **Google Gemini API key** (see [Environment variables](#environment-variables) below). **Keep your API key secret**—use `.env.local` or `secret.env` and never commit them (they are listed in `.gitignore`).

---

## Features

- **Hero & overview** – Project intro, 2/3/4 BHK from ₹1.20 Cr*, key highlights  
- **Amenities** – Listed amenities and lifestyle offerings  
- **Pricing** – Pricing section with enquiry CTA  
- **Gallery** – Image gallery for project visuals  
- **Location & contact** – Google Maps embed, site address, phone, email, RERA  
- **AI Chat widget** – **Implemented Chatbot** using **Google Gemini API** for price, location, floor plans, and amenities  
- **Enquiry modal** – Lead capture form  
- **Sticky actions** – Quick access to call, WhatsApp, and enquiry  
- **Responsive layout** – Mobile-friendly with Tailwind CSS  

---

## Tech stack

- **React 19** + **TypeScript**  
- **Vite** – Build and dev server  
- **Tailwind CSS** (CDN) – Styling  
- **Lucide React** – Icons  
- **Google Gemini** – AI chat backend (Gemini API)  

---

## Getting started

### Prerequisites

- Node.js 18+  
- npm or yarn  

### Install and run

```bash
# Clone the repo
git clone https://github.com/skr-c0der/Godrej-RealEstate-.git
cd Godrej-RealEstate-

# Install dependencies
npm install

# Configure environment (see below)
# Create .env.local and add GEMINI_API_KEY=your_google_gemini_api_key

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview   # Preview production build
```

---

## Environment variables

| Variable           | Description                          |
|--------------------|--------------------------------------|
| `GEMINI_API_KEY`   | Google Gemini API key for the AI chat |

**Important:** Keep your API key secret.

- Create a **`.env.local`** file in the project root (or use **`secret.env`** if your setup reads it) and add:
  ```env
  GEMINI_API_KEY=your_google_gemini_api_key
  ```
- **Do not commit** `.env`, `.env.local`, `secret.env`, or any file containing tokens. They are already listed in **`.gitignore`**.

---

## Project structure

```
├── App.tsx              # Main app and layout
├── index.html           # HTML entry
├── index.tsx             # React entry
├── index.css             # Global styles
├── vite.config.ts       # Vite config (injects GEMINI_API_KEY for build)
├── constants.ts          # App constants & AI system instruction
├── types.ts              # TypeScript types
├── assets/               # Screenshots and images for README
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Overview.tsx
│   ├── Amenities.tsx
│   ├── Pricing.tsx
│   ├── Gallery.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── EnquiryModal.tsx
│   ├── StickyActions.tsx
│   ├── AIChatWidget.tsx   # Chatbot UI (uses Gemini)
│   └── Section.tsx
└── services/
    └── geminiService.ts   # Google Gemini API integration
```

---

## Repository

**[Godrej Real Estate](https://github.com/skr-c0der/Godrej-RealEstate-)**

---

## License

ISC
