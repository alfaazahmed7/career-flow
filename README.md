# CareerFlow

**A full-stack job search and career management platform.**

CareerFlow brings job applications, interview schedules, career resources, and job search analytics into one organized workspace. Instead of managing multiple spreadsheets, bookmarks, and documents, users can track their entire job search from a centralized dashboard.

## Features

- **Dashboard overview** — View a summary of application activity, upcoming interviews, and job search progress.
- **Application management** — Create, view, edit, and delete applications. Search, filter by status, and sort application records.
- **Interview management** — Schedule interviews, manage interview details, and track their progress and outcomes.
- **Career resources** — Save useful links, including professional profiles and career-related resources.
- **Document management** — Upload and organize resumes, cover letters, certificates, and portfolios using cloud storage.
- **Job search analytics** — Explore application trends, status distributions, and interview activity through interactive charts.
- **Account settings** — Update profile information, change passwords, log out, and delete accounts.
- **Responsive interface** — Light and dark themes, smooth scrolling, and responsive dashboard layouts.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL, Neon |
| ORM | Drizzle ORM |
| File storage | Supabase Storage |
| Authentication | JWT, HTTP-only cookies, bcrypt |
| Visualization | Recharts |
| UI & experience | Framer Motion, Lenis, next-themes |

## Architecture

CareerFlow uses a separated frontend and backend architecture. The Next.js client communicates with an Express REST API, which handles business logic, authentication, and data access.

```text
Next.js Client
      |
      v
Express REST API
      |
      +---- Drizzle ORM ---- Neon PostgreSQL
      |
      +---- Supabase Storage
```

The backend is organized into routes, controllers, services, middleware, and configuration modules to keep responsibilities separated and maintain the codebase as the project grows.

## Project Structure

```text
career-flow/
├── client/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── lib/
│       ├── services/
│       └── types/
└── server/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middlewares/
    │   ├── routes/
    │   ├── services/
    │   └── types/
    ├── drizzle/
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js and npm
- A PostgreSQL database (Neon is used in this project)
- A Supabase project with a storage bucket for career documents

### 1. Clone the repository

```bash
git clone https://github.com/alfaazahmed7/career-flow.git
cd career-flow
```

### 2. Install dependencies

```bash
cd client
npm install
cd ../server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside `server/`:

```env
PORT=8000
DATABASE_URI=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
NEXT_CLIENT_URL=http://localhost:3000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SECRET_KEY=your_supabase_secret_key
SUPABASE_BUCKET_NAME=career-documents
```

Create a `.env.local` file inside `client/`:

```env
NEXT_PUBLIC_SERVER_URL=http://localhost:8000
JWT_SECRET=your_jwt_secret
```

Use your own credentials and create the configured Supabase storage bucket. Never commit environment files or secret keys to version control.

### 4. Set up the database

Apply the existing Drizzle migrations to your configured PostgreSQL database before starting the application.

### 5. Run the application

Start the backend from the `server` directory:

```bash
npm run dev
```

In a separate terminal, start the frontend from the `client` directory:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The API runs on port `8000` by default.

## API Overview

The REST API includes modules for:

- Authentication and account management
- Applications
- Interviews
- Career resources
- Documents
- Dashboard overview
- Job search analytics

Protected endpoints require authentication. The backend uses middleware to validate requests and services to scope user-specific data to the authenticated account.

## Security & Data Handling

- Password hashing with bcrypt.
- JWT-based authentication and HTTP-only cookies.
- Protected API routes and user-scoped data access.
- Supabase Storage for uploaded documents, with signed URLs for access.
- Centralized backend error handling.

## Project Purpose

CareerFlow was built as a practical full-stack project to solve a real job search organization problem while exploring modern application architecture, relational database design, authentication, cloud storage, and data visualization.

## Author

Built by [Alfaaz Ahmed](https://github.com/alfaazahmed7).

---

If you find CareerFlow useful, consider giving the repository a star.