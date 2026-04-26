# Abanyembabazi Organization Web Portal

![Abanyembabazi Logo](/logo.png)

Abanyembabazi is a comprehensive web platform designed for the **Abanyembabazi Foundation**, a non-profit organization dedicated to restoring dignity and hope to vulnerable children, mothers, and families in Rwanda. The platform features a premium, interactive public website and a powerful administrative dashboard for managing organizational data, applications, and analytics.

## 🌟 Key Features

### Public Website
- **Cinematic Hero Slider**: High-impact introduction with smooth Ken Burns (zoom) transitions and cross-fades.
- **Impact Tracking**: Real-time visualization of the foundation's reach (Children fed, Mothers supported, etc.).
- **Dynamic Project Showcase**: Detailed view of ongoing initiatives across Rwanda.
- **Partner & Volunteer Portals**: Interactive forms for community engagement with instant database persistence.
- **Mobile First**: Fully responsive design tailored for a premium experience on any device.
- **Branded Loading Experience**: Custom 2.5s circular loading screen featuring the organization's logo.

### Admin Dashboard (The Nerve Center)
- **Real-Time Analytics**: 
  - **Growth Trends**: 12-month Area Chart tracking partner and volunteer registrations.
  - **Inquiry Distribution**: Pie Chart breakdown of organizational data.
  - **Status Overview**: Bar Chart for monitoring pending vs. reviewed tasks.
- **Centralized Management**:
  - **Staff Management**: Add/Edit team members and roles.
  - **Project Management**: Update project status, categories, and impact counts.
  - **Application Review**: Process Partner and Volunteer requests with internal notes and status tracking.
  - **Site Settings**: Live control over Hero titles, subtitles, contact info, and logos without touching code.
- **Smart Search**: Global dashboard search and specific list filtering with database-level optimization.
- **Secure Authentication**: Protected routes with session management and secure logout.

## 🚀 Tech Stack

### Frontend
- **React 18** (Vite-powered)
- **Tailwind CSS** (Custom Design System)
- **Framer Motion** (Premium Animations)
- **Recharts** (Data Visualization)
- **Lucide React** (Iconography)
- **TanStack Query** (State Management)

### Backend
- **PHP 8.x** (Custom REST API)
- **MySQL** (Database)
- **PDO** (Secure Database Interaction)

## 🛠️ Installation & Setup

### 1. Prerequisites
- **XAMPP** or any WAMP/LAMP stack.
- **Node.js** (v18 or higher).
- **Git**.

### 2. Database Setup
1. Open phpMyAdmin.
2. Create a new database named `abanyembabazi`.
3. Import the `backend/database.sql` file.
4. (Optional) Run `backend/optimize.sql` to apply high-performance indexing.

### 3. Backend Configuration
1. Open `backend/config.php`.
2. Update the database credentials (`DB_USER`, `DB_PASS`) to match your local setup.

### 4. Frontend Setup
1. Open your terminal in the project root.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📂 Project Structure

```text
├── backend/                # PHP API & Database scripts
│   ├── api.php             # Main API entry point
│   ├── config.php          # Database & CORS configuration
│   └── database.sql        # Database schema
├── src/
│   ├── api/                # API Client (Axios-like fetch wrapper)
│   ├── components/         # Reusable UI Components
│   ├── lib/                # Contexts, Guards, and Utilities
│   └── pages/              # Public & Admin Page Components
├── public/                 # Static assets (Logo, Favicon)
└── index.css               # Global styles & Animations
```

## 📈 Database Optimization
The system uses advanced **FULLTEXT Indexing** and standard **B-Tree Indexes** to ensure that searching through thousands of applications remains lightning-fast.

## 🔒 Admin Access
The administrative portal is protected.
- **URL**: `/admin-login`
- **Default Credentials**: Check the `Admins` table in the database for the initial setup.

---

**Developed for Abanyembabazi Foundation - Rwanda**  
*Restoring Hope, Empowering Lives.*
