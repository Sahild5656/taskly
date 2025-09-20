# Taskly - Task Management System

Taskly is a web-based task and project management system built with **Next.js**, **TypeScript**, **React-Bootstrap**, **Framer Motion**, and **SQLite/Prisma ORM**.  
It allows users to create projects, add tasks, mark tasks as completed, and manage their workflow efficiently.  

---

## Features

- User authentication (login/signup) using JWT
- Create, update, delete projects
- Create, update, delete tasks within projects
- Mark tasks as completed/incomplete
- Responsive sidebar with hamburger menu for mobile devices
- Clean and modern UI with Bootstrap + Framer Motion animations

---

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, React-Bootstrap, Framer Motion  
- **Backend:** Next.js API Routes, Prisma ORM  
- **Database:** SQLite  
- **Authentication:** JWT + Cookies  
- **Icons:** React-Icons, Lucide-React  
- **Deployment:** Vercel / GitHub Pages  

---

## Setup Instructions

### 1. Clone the repository

git clone https://github.com/<your-username>/taskly.git
cd taskly

## 2. Install dependencies
npm install

## 3. Configure environment variables
DATABASE_URL="file:./dev.db"
JWT_SECRET="your_jwt_secret_key_here"
NEXTAUTH_URL="http://localhost:3000"

## 4. Setup the database
npx prisma migrate dev --name init
npx prisma generate

## 5.  Run the development server
npm run dev
Visit http://localhost:3000 in your browser.