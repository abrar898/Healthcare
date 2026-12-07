# BioCare: Smart Healthcare Platform

## Overview

BioCare is a comprehensive, full-stack healthcare management platform designed to bridge the gap between patients and healthcare providers. It leverages modern web technologies and AI integration to offer features like real-time video consultations, appointment management, intelligent hospital search, and AI-driven medical document analysis.

## 🚀 Key Features

### For Patients
- **User Dashboard**: Personalized dashboard to manage health records and appointments.
- **Appointment Booking**: Easy scheduling with doctors.
- **Video Consultations**: Real-time video calls with doctors using WebRTC.
- **Hospital Locator**: Interactive map to find nearby hospitals (powered by Leaflet).
- **Medical Records**: Upload and manage medical documents.
- **AI Health Assistant**: AI-powered features for analyzing reports (OCR/PDF parsing) and answering queries.

### For Doctors
- **Doctor Dashboard**: Manage patient appointments and schedules.
- **Consultation Interface**: Conduct video calls and view patient history.
- **Patient Management**: Access and review patient medical records.

### Core Functionality
- **Real-time Communication**: Socket.io integration for instant updates and chat.
- **Secure Authentication**: JWT-based authentication for secure access.
- **Responsive Design**: Fully responsive UI built with Tailwind CSS.
- **AI Integration**: Utilizes OpenAI, Groq, and Pinecone for advanced data processing and search capabilities.

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (responsive, mobile drawer navigation)
- **State Management**: React Context / Hooks
- **Real-time**: Socket.io-client
- **Video/Audio**: Simple-peer (WebRTC)
- **Maps**: Leaflet, React-Leaflet
- **Charts**: Recharts
- **Forms**: React Hook Form

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **Authentication**: JSON Web Tokens (JWT), Bcryptjs
- **Real-time**: Socket.io
- **AI/ML**: 
    - OpenAI API
    - Groq SDK
    - Pinecone (Vector Database)
    - Tesseract.js (OCR)
- **File Handling**: Multer, PDF-parse, Mammoth

## 📂 Project Structure

```bash
Healthcare/
├── backend/                # Node.js/Express Backend
│   ├── config/             # Configuration files
│   ├── controllers/        # Route controllers
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── services/           # Business logic & external services
│   ├── uploads/            # File upload directory
│   └── server.js           # Entry point
│
├── frontend/               # Next.js Frontend
│   ├── app/                # App Router pages & layouts
│   ├── components/         # Reusable React components
│   ├── contexts/           # React Context providers
│   ├── services/           # API & Socket services
│   └── public/             # Static assets
└── README.md               # Project Documentation
```

## 👤 Demo accounts

The API seeds these on start (`npm run seed:demo`). Every account uses the password `demo1234`, and the login page has one-click buttons for each.

| Role | Email |
| --- | --- |
| Patient | patient@demo.care |
| Doctor | doctor@demo.care |
| Lady Health Worker | lhw@demo.care |
| Pharmacist | pharmacist@demo.care |
| Admin | admin@demo.care |

Self-registration is open to patients, doctors, health workers and pharmacists. Admin accounts can't be created through the API.

## ⚙️ Local setup

Prerequisites: Node.js 20+, and MongoDB (local or Atlas).

```bash
git clone https://github.com/abrar898/Healthcare.git
cd Healthcare

# API
cd backend
cp .env.example .env        # set MONGO_URI and JWT_SECRET
npm install
npm run seed:demo           # demo users, doctors, 29 hospitals, medications
npm run dev                 # http://localhost:5000  (health: /api/health)

# Web (second terminal)
cd ../frontend
cp .env.example .env.local  # NEXT_PUBLIC_API_URL=http://localhost:5000/api
npm install
npm run dev                 # http://localhost:3000
```

The AI keys (`GROQ_API_KEY`, `OPENAI_API_KEY`, `PINECONE_API_KEY`) are optional. Without them the app still runs, and the AI endpoints answer with a clear 503.

## 🚀 Deployment

### 1. Database: MongoDB Atlas
1. Create a free M0 cluster and a database user.
2. Under Network Access, allow `0.0.0.0/0`, because Render's outbound IPs change.
3. Copy the connection string, e.g. `mongodb+srv://user:pass@cluster.mongodb.net/healthcare`.

### 2. API: Render
1. In Render, choose **New → Blueprint** and pick this repo. It reads `render.yaml`.
2. Fill in the prompted values:
   - `MONGO_URI`: from Atlas.
   - `CORS_ORIGINS`: your Vercel URL. Add it after step 3, or leave it empty to allow all origins.
   - The AI keys, if you have them.
   - `JWT_SECRET` is generated for you.
3. Each boot runs the demo seed and then the server. Check `https://<service>.onrender.com/api/health`.

The free plan sleeps after inactivity, so the first request can take about 30 seconds. Its disk is ephemeral: uploaded files (chat attachments, generated prescription PDFs) are lost on redeploy. Records in MongoDB are kept.

### 3. Web: Vercel
1. Import the repo in Vercel and set **Root Directory** to `frontend`. The framework is detected as Next.js.
2. Add the environment variable `NEXT_PUBLIC_API_URL=https://<service>.onrender.com/api`.
3. Deploy, then put the Vercel URL into `CORS_ORIGINS` on Render.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

## 📄 License

This project is licensed under the ISC License.
