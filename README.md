<div align="center">

# 🎨 Art By Meenaja

*Thoughts. Stories. Paintings. A journal of emotional connections.*

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer)](https://www.framer.com/motion/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)

A beautifully crafted digital art journal and curated gallery built around the paintings, thoughts, and stories of **Meenaja Morris**. 
This is not a typical eCommerce site, but an interactive storytelling platform where each artwork is an invitation to explore emotions, reflections, and art collecting.

</div>

<br />

## ✨ Key Features

- 🎭 **Avant-Garde UI & Smooth Animations**: Fluid page transitions, custom cursors, magnetic buttons, and Lenis smooth scrolling.
- 🖼️ **Dynamic Digital Gallery**: High-resolution image zoom, storytelling components, and immersive ambient aura effects.
- 🤝 **Collector's Offer System**: A seamless flow allowing collectors to submit private offers for paintings directly to the artist.
- 💭 **Interactive Interpretations**: Viewers can leave their own reflections on paintings, extending the narrative of each piece.
- 🔐 **Admin Dashboard**: Secure Supabase-backed CMS for the artist to manage paintings, review offers, read reflections, and export subscribers.
- 📬 **Automated Notifications**: Integrated with Resend to notify the artist instantly when offers and reflections are submitted.

---

## 🛠️ Tech Stack

| Category | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS & Vanilla CSS custom variables |
| **Animations** | Framer Motion & Lenis Scroll |
| **Database & Auth** | Supabase (PostgreSQL, Row Level Security, Storage) |
| **Emails** | Resend API |

---

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### 1️⃣ Prerequisites
Ensure you have Node.js and npm installed. You will also need a Supabase project and a Resend API key for full functionality.

### 2️⃣ Installation
Clone the repository and install the dependencies:
```bash
git clone https://github.com/yourusername/art-by-meenaja.git
cd art-by-meenaja
npm install
```

### 3️⃣ Environment Setup
Copy `.env.example` to `.env.local` (or create a new `.env.local` file) and fill in your keys:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
RESEND_API_KEY=your_resend_api_key
ADMIN_EMAIL=meenajamorri@gmail.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 4️⃣ Database Setup
Run the SQL scripts located in the `supabase/schema.sql` file directly in your Supabase project's SQL Editor to create tables, policies, and buckets. 

> **Important**: Ensure that the `paintings` bucket is set to **Public** in your Supabase Storage settings so images render correctly on the frontend.

### 5️⃣ Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 🔒 Admin Access

The admin dashboard is protected via **Supabase Authentication**. 

1. Go to your Supabase project's **Authentication** tab.
2. Click **Add User** and create an account.
3. Navigate to `http://localhost:3000/admin/login` and log in with those credentials to securely manage the site.

---

## 📝 License

> All artwork, images, and stories are the exclusive property of **Meenaja Morris**. 
> Code is available for reference and deployment purposes.
