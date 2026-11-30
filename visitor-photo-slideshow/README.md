# Visitor Photo Slideshow

A React + Express + MongoDB application for the Visitor Photo Slideshow assignment.

## Features
- Register visitors using name and email.
- Recognize returning visitors by normalized email.
- Upload up to 5 JPG, PNG or WebP photos per request (5 MB maximum each).
- Require confirmation that identifiable people have agreed to public display.
- Show all uploaded photos in a TV-friendly slideshow, 8 seconds per photo.
- Refresh the display every 15 seconds so new uploads appear without restarting the display.

## Stack
React, Vite, CSS, Node.js, Express, MongoDB, Mongoose, Multer.

## Requirements
Node.js 18+ and MongoDB.

## Run locally
1. Start MongoDB.
2. Backend terminal:
   ```bash
   cd backend
   npm install
   ```
   Copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`), edit `MONGODB_URI` if needed, then:
   ```bash
   npm run dev
   ```
3. Frontend terminal:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Open the Vite URL (normally http://localhost:5173). Open `/display` on the TV/computer display.

## API
- `GET /api/health`
- `POST /api/visitors/register` JSON `{ "name": "Asha", "email": "asha@example.com" }`
- `POST /api/photos/upload` multipart fields `visitorId`, `consent=true`, and `photos` files
- `GET /api/photos/slideshow`

## Important demo limitations
This is a classroom project, not a production photo-hosting service. It uses local disk storage and treats uploader confirmation as the consent signal. Production use should add moderation, HTTPS, authenticated deletion/withdrawal, rate limiting, malware scanning, retention rules and managed object storage. Do not upload sensitive/private photos.
