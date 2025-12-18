# Smart Care Healthcare Platform

## Overview

Smart Care Healthcare is a comprehensive, full-stack healthcare management platform designed to bridge the gap between patients and healthcare providers. It leverages modern web technologies and AI integration to offer features like real-time video consultations, appointment management, intelligent hospital search, and AI-driven medical document analysis.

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
- **Styling**: Tailwind CSS, GSAP (Animations)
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

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (Local or Atlas)
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/abrar898/Healthcare.git
cd Healthcare
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following variables (example):
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_key
GROQ_API_KEY=your_groq_key
PINECONE_API_KEY=your_pinecone_key
```

Start the backend server:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

### 3. Frontend Setup
Navigate to the frontend directory and install dependencies:
```bash
cd ../frontend
npm install
```

Create a `.env.local` file in the `frontend` directory (if needed) or configure `next.config.js`.

Start the frontend development server:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

## 📄 License

This project is licensed under the ISC License.
