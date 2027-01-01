# Assignment 9-Category:002 — SalonBook

## Current Project Name

**Salora — Salon Appointment Booking Platform**

This repository implements the Assignment 9-Category:002 SalonBook salon appointment booking platform requirements.

Salora is a full-stack salon appointment booking platform for customers and admins. Customers can discover services, request appointments, manage profiles, and view appointment status. Admins can manage services, appointments, users, profile, and dashboard statistics.

## Live Links

- Live client site: https://salora-psi.vercel.app
- Live server/API: https://salora-server.vercel.app
- Client GitHub repository: https://github.com/devBySaif/Salora-Client
- Server GitHub repository: https://github.com/devBySaif/salora-server

## Demo Credentials

Do not commit real passwords.

- Admin email: `ADD_ADMIN_EMAIL`
- Admin password: `ADD_ADMIN_PASSWORD`
- Customer email: `ADD_CUSTOMER_EMAIL`
- Customer password: `ADD_CUSTOMER_PASSWORD`

To create an admin, register a normal customer account, then update that user's `role` to `"admin"` in the MongoDB `users` collection. Set `isBlocked` to `false`.

## Core Features

### Public Website

- Responsive homepage
- Banner image section
- Category section
- Featured salon services
- Browse Services page
- Search, category filter, and price sorting
- Dynamic service details route
- How booking works section
- Dummy review marquee
- Footer with address and social icons

### Authentication

- Email/password registration
- Email/password login
- Google OAuth login/signup
- Customer role default on public registration
- Admin role assigned from MongoDB
- Blocked user check
- Better Auth session-cookie auth
- Better Auth JWT plugin
- JWT bearer verification on protected Express routes
- Role-based customer/admin dashboard routing

### Customer Dashboard

- Customer overview with dynamic counts
- Recent appointments
- My Appointments page
- Pending appointment cancellation
- Profile page
- Name, phone, and optional profile image update
- ImgBB profile image upload
- Navbar avatar with database name/image
- Dashboard and logout dropdown

### Admin Dashboard

- Admin overview statistics
- Pending requests confirm
- Manage Services:
  - Create
  - Edit
  - Delete confirmation dialog
  - Active/inactive status
  - ImgBB image upload
  - Search
- Manage Appointments:
  - Pending confirm
  - Pending/confirmed cancel
- Manage Users:
  - Block/unblock customer
- Admin profile update
- Transactions page prepared for Stripe later

### Appointment Flow

- Protected dynamic service details page
- Date selection
- Time slot selection
- Optional message
- Customer-only appointment request
- Pending/unpaid status
- Duplicate date/time conflict check
- Customer own appointments load
- Admin all appointments load

## Service Categories

- Haircut & Styling
- Hair Coloring
- Hair Treatment
- Facial & Skincare
- Makeup
- Manicure & Pedicure
- Spa & Massage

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
- Stripe package installed; payment flow not implemented yet

## MongoDB Collections

- `users`
  - Better Auth user records
  - `role`
  - `isBlocked`
  - `phone`
  - `image`
- `services`
  - `serviceName`
  - `category`
  - `description`
  - `price`
  - `duration`
  - `image`
  - `status`
  - `createdAt`
- `appointments`
  - `serviceId`
  - `customerId`
  - `appointmentDate`
  - `timeSlot`
  - `message`
  - `servicePrice`
  - `paymentStatus`
  - `status`
  - `createdAt`
- `jwks`
  - Better Auth JWT signing keys

## Environment Variables

### Client `.env`

```env
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
MONGODB_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_SERVER_URL=http://localhost:5000
```

### Server `.env`

```env
PORT=5000
CLIENT_URL=http://localhost:3000
NEXT_APP_URL=http://localhost:3000
MONGODB_URI=
DB_USER=
DB_PASSWORD=
IMGBB_API_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

`STRIPE_WEBHOOK_SECRET` is required when Stripe payment/webhook flow is implemented.

## Local Setup

### Client

```bash
cd salora-client
npm install
npm run dev
```

Client default:

```text
http://localhost:3000
```

### Server

```bash
cd salora-server
npm install
npm run dev
```

Server default:

```text
http://localhost:5000
```

## Protected Backend Routes

Protected routes use Better Auth session cookie or JWT bearer token.

JWT bearer format:

```http
Authorization: Bearer <JWT_TOKEN>
```

JWT token helper:

```ts
import { getJwtToken } from "@/lib/auth-client";

const token = await getJwtToken();
```

Protected route groups:

- Admin routes:
  - `/api/services/admin/all`
  - `/api/services` POST
  - `/api/services/:id` PUT/DELETE
  - `/api/appointments/admin/all`
  - `/api/appointments/:id/admin-status`
  - `/api/users/admin/all`
  - `/api/users/:id/block`
- Customer routes:
  - `/api/appointments` POST
  - `/api/appointments/customer`
  - `/api/appointments/:id/customer-cancel`
- Session routes:
  - `/api/profile` GET/PATCH

## Google OAuth

Google OAuth uses Better Auth `socialProviders.google`.

Authorized redirect URI:

```text
http://localhost:3000/api/auth/callback/google
```

Production redirect URI:

```text
https://YOUR_CLIENT_DOMAIN/api/auth/callback/google
```

## Stripe Status

Stripe keys are present in `.env`, but payment checkout/webhook flow is not implemented yet. Payment is intentionally excluded from current feature completion.

## Production Notes

- Set production `BETTER_AUTH_URL`
- Set production `NEXT_APP_URL`
- Set production `CLIENT_URL`
- Set production `NEXT_PUBLIC_SERVER_URL`
- Set production MongoDB URI
- Set Google OAuth production redirect URI
- Set Stripe live/test keys and webhook secret when payment is added
- Add real live client/server URLs to README
- Add real admin/customer demo credentials only in submission form or secure documentation
- Never commit `.env` secrets

## Submission Checklist

- Add live client site link
- Add live server/API link
- Add GitHub repository link
- Add client repository link
- Add server repository link
- Add admin email/password
- Add customer email/password
- Add real test account credentials only in secure submission documentation
- Test admin role from MongoDB `users` collection
- Test customer registration/login
- Test Google OAuth redirect URI
- Test protected JWT bearer routes
- Test ImgBB image upload
- Test service CRUD
- Test appointment confirm/cancel
- Test block/unblock user
- Test responsive mobile/tablet/desktop views
- Add Stripe payment/webhook flow later
