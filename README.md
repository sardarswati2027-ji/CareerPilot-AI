# AI Resume Analyzer & Interview Coach

A full-stack AI application that analyzes resumes, compares them with a job description, identifies skill gaps, and generates tailored interview questions.

## Features
- Upload a PDF resume and extract its text.
- Get an AI-generated resume summary, strengths, improvement areas and an estimated score.
- Compare a resume with a target job description.
- Identify matching skills and skill gaps.
- Generate role-specific interview questions and preparation tips.
- Save analysis history in MongoDB (when configured).
- Responsive React + Tailwind interface.

## Tech stack
React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Mongoose, Google Gemini API, Multer, pdf-parse.

## Run locally

### 1. Requirements
Install Node.js 18+ and MongoDB (local MongoDB or MongoDB Atlas).

### 2. Configure the backend
```bash
cd server
cp .env.example .env
```
Add your Gemini API key and MongoDB connection string to `server/.env`.
Get a Gemini API key from https://aistudio.google.com/app/apikey

### 3. Install and run
From the project root:
```bash
npm install
npm run install:all
npm run dev
```
Frontend: http://localhost:5173  
Backend: http://localhost:5000

If you prefer separate terminals:
```bash
cd server && npm install && npm run dev
cd client && npm install && npm run dev
```

## Environment variables
Create `server/.env` using `.env.example`:
- `PORT`: API port (default 5000)
- `MONGODB_URI`: MongoDB connection string
- `GEMINI_API_KEY`: Gemini API key
- `CLIENT_ORIGIN`: frontend origin (default http://localhost:5173)

Never commit `.env` or expose your API key in frontend code.

## API
- `GET /api/health` — API status
- `POST /api/analyze` — multipart form-data: `resume` (PDF), optional `jobDescription`, optional `targetRole`
- `GET /api/history` — recent saved analyses (MongoDB required)

## Deploy
1. Push this repository to GitHub.
2. Deploy `server` as a Node web service on Render. Set Root Directory to `server`, Build Command `npm install`, Start Command `npm start`.
3. Add `GEMINI_API_KEY`, `MONGODB_URI`, `CLIENT_ORIGIN`, and `PORT` (Render supplies PORT) in the backend environment settings.
4. Deploy `client` on Vercel. Set Root Directory to `client`, Framework Preset to Vite, Build Command `npm run build`, Output Directory `dist`.
5. Add `VITE_API_URL` in Vercel, pointing to your deployed backend URL (for example `https://your-api.onrender.com`).
6. Update the backend `CLIENT_ORIGIN` to your Vercel URL and redeploy the backend.

A live URL is created only after you complete deployment. Do not publish a placeholder URL as a working demo.

## GitHub repository description
AI-powered resume analyzer and interview coach built with React, Node.js, Express, MongoDB and Gemini AI.

## Suggested GitHub topics
`react` `nodejs` `express` `mongodb` `gemini-ai` `resume-analyzer` `interview-preparation` `fullstack`

## Important
This is an interview portfolio project, not a hiring decision system. The AI output can be inaccurate; users should review suggestions. Uploaded resumes contain personal information: use test data while developing and add authentication, access controls, file deletion and a privacy policy before production use.
