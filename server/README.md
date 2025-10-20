Parks Waste Management - backend

This is a minimal Express + TypeScript server that uses MongoDB (Mongoose) to store users and hashed passwords.

Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `PORT` if needed.
2. Install dependencies and run in dev mode:

```powershell
cd server
npm install
npm run dev
```

This will start the server on the configured port (default 4000). Endpoints:
- POST /api/auth/register { email, password }
- POST /api/auth/login { email, password }

Note: This is a starting point. In production you should add JWT/session tokens, validation, rate limiting and TLS.
