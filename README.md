# Equipment Borrowing System

A MERN web app where students request equipment and an admin approves requests and records returns. It prevents double bookings.

## Live links
- App: https://equipment-borrowing-88p5.netlify.app
- API: https://equipment-borrowing-dlt8.onrender.com/api/health

The first request may take about a minute while the free server wakes up.

## Features
- JWT login with bcrypt password hashing
- Admin and student roles
- Equipment management, search and pagination
- Borrowing requests with approval, returns and overdue flags

## Run locally
1. In `backend`, create `.env` with `MONGO_URI` and `JWT_SECRET`, then run `npm install` and `node server.js`.
2. In `frontend`, run `npm install` and `npm run dev`.
