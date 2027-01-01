# Salora — Salon Appointment Booking Platform

## Project Name and Description

**Salora** is a full-stack salon appointment booking platform for customers and admins. Customers can browse services, request appointments, manage profiles, and view appointment status. Admins can manage services, appointments, users, profile, and dashboard statistics.

## Important Features

- Responsive homepage, banner, category, featured service, review, and footer sections
- Browse Services page with search, category filter, and price sorting
- Dynamic service details route
- Email/password registration and login
- Google OAuth login/signup
- Customer/admin role-based dashboard routing
- Better Auth session-cookie authentication
- Better Auth JWT plugin and protected backend bearer routes
- Customer overview and appointment history
- Customer profile with optional image upload
- Admin overview and pending request management
- Admin service create/edit/delete
- Admin appointment confirm/cancel
- Admin user block/unblock
- ImgBB image upload
- MongoDB service, appointment, user, and JWT key storage
- Stripe keys prepared; checkout/webhook payment flow is not implemented yet

## Technology Stack

### Client

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui / Base UI
- Better Auth
- Better Auth JWT plugin
- Lucide React
- MongoDB client

### Server

- Express 5
- Node.js ESM
- MongoDB native driver
- Better Auth session verification
- JWT bearer verification
- ImgBB upload API
- CORS
- dotenv
- Stripe package installed

## Installation Instructions

### Client

```bash
cd salora-client
npm install
```

### Server

```bash
cd salora-server
npm install
```

## How to Run the Project Locally

### Client

```bash
cd salora-client
npm run dev
```

Client URL:

```text
http://localhost:3000
```

### Server

```bash
cd salora-server
npm run dev
```

Server URL:

```text
http://localhost:5000
```

## Required Environment Variables

Names only; never commit actual secret values.

### Client

```text
BETTER_AUTH_SECRET
BETTER_AUTH_URL
MONGODB_URI
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
NEXT_PUBLIC_SERVER_URL
STRIPE_PUBLISHABLE_KEY
```

### Server

```text
PORT
CLIENT_URL
NEXT_APP_URL
MONGODB_URI
DB_USER
DB_PASSWORD
IMGBB_API_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
```

## Live Website Link

- Client live site: https://salora-psi.vercel.app
- Live server/API: https://salora-server.vercel.app

## Client and Server Repository Links

- Client repository: https://github.com/devBySaif/Salora-Client
- Server repository: https://github.com/devBySaif/salora-server
