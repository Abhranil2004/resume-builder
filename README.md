# 🚀 AI Resume Builder (Full-Stack MERN)

A premium, state-of-the-art AI-powered Resume Builder ecosystem designed to streamline career branding. Equipped with real-time generative copywriting, rapid local document parsing, responsive image CDN optimization, and out-of-the-box serverless Vercel configurations.

---

## 🎨 Key Features

* **🤖 GenAI Copywriting (Gemini 2.5 Flash)**: Optimizes professional summaries and job descriptions on the fly, tailoring your experience to hit international ATS-matching keywords.
* **📄 Local PDF parsing**: Seamless, client-side detail extraction from uploaded PDF resumes without server-side database storage latency.
* **📸 Smart Media Cropping (ImageKit)**: Integrates ImageKit CDNs to handle auto-compression, automated face-detection focus cropping, and background removal overlays.
* **🌟 Turnkey Sub-Pages**: Includes a beautifully crafted **About Page** (`/about`) complete with a visual platform stack grid, developer profile cards, and scroll-to-top behaviors.
* **🛡️ Secure Verification Route (`/api/verify-keys`)**: A custom health-check API endpoint that verifies connection readiness for MongoDB, JWT configurations, ImageKit credentials, and actual Gemini AI completions.
* **⚡ Seamless Vercel Routing**: Configured routing tables (`vercel.json`) to handle serverless Node Express execution and Vite single page application (SPA) client-side rewrites.

---

## 🏗️ Technical Stack

* **Frontend**: React (Vite), Redux Toolkit (State Management), React Router v7, Tailwind CSS, Lucide Icons, Axios.
* **Backend**: Node.js, Express.js (Restful API routing), Mongoose (MongoDB ODM).
* **AI & Infrastructure**: OpenAI SDK (Gemini compatibility mapping), ImageKit CDN, Vercel Serverless.

---

## ⚙️ Environment Configurations

Before starting the server or launching deployments, create and configure the respective `.env` files in `client/` and `server/` directories:

### 1. Server Environment (`server/.env`)
```env
PORT = 3000
JWT_SECRET = "your-jwt-secure-string"
MONGODB_URI = "mongodb+srv://<user>:<password>@cluster.mongodb.net/"

# ImageKit Media API
IMAGEKIT_PRIVATE_KEY = "private_your-private-key"

# Generative AI (Gemini 2.5 Flash)
OPENAI_API_KEY = "your-gemini-api-key"
OPENAI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai/"
OPENAI_MODEL = "gemini-2.5-flash"
```

### 2. Client Environment (`client/.env`)
```env
# Points to local Express server or your deployed Vercel backend URL
VITE_BASE_URL = "http://localhost:3000"
```

---

## 🚀 Local Installation & Quickstart

Follow these commands to get your local environment running:

### 1. Clone & Set Up Dependencies
```bash
# Clone the repository
git clone https://github.com/Abhranil2004/AI-Resume-Builder.git
cd AI-Resume-Builder

# Install Server dependencies
cd server
npm install

# Install Client dependencies
cd ../client
npm install
```

### 2. Start the Applications (Development Mode)
```bash
# In one terminal tab: Start the Backend server
cd server
npm run server

# In another terminal tab: Start the Frontend Vite client
cd client
npm run dev
```
Open `http://localhost:5173` to view the frontend in action!

---

## 🌩️ Vercel Deployment Guide

We have preconfigured Vercel deployment setups for a rapid global publish.

### 1. Deploy the Backend (`server/`)
1. Create a new project in your **Vercel Dashboard**, root set to `server`.
2. Map all environment variables from `server/.env` inside Vercel project settings.
3. Click **Deploy**. Copy the generated URL (e.g. `https://resume-builder-backend.vercel.app`).
4. Test key status by visiting `https://<your-backend-domain>/api/verify-keys`.

### 2. Deploy the Frontend (`client/`)
1. Create a new project in your **Vercel Dashboard**, root set to `client`.
2. Configure **Environment Variables**: Add `VITE_BASE_URL` pointing to your deployed backend URL.
3. Click **Deploy** and your full-stack application is live!

---

## 🛡️ License

Distributed under the ISC License. Created with ❤️ by **Abhranil Dutta**.
