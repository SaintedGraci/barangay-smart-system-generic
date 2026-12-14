# 🏛️ Barangay Smart System - Boilerplate Template

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/SaintedGraci/barangay-smart-system-generic/pulls)

A complete, production-ready **boilerplate/template** for digitizing barangay document management and services. This system allows residents to request official documents online and enables administrators to efficiently manage and process these requests.

> **🎯 This is a reusable template** - Ready to be customized for ANY barangay in the Philippines!
> 
> **⚡ Quick Start:** Just configure environment variables, replace the logo, and deploy!

---

## ✨ Key Features

### For Residents
- 📱 **Online Document Requests** - Barangay Clearance, Certificates, IDs
- 📝 **Complaint Management** - File and track complaints
- 📢 **Real-time Announcements** - Stay updated with barangay news
- 🔔 **Push Notifications** - Get notified of request status changes
- 👤 **Profile Management** - Update personal information
- 📄 **Request History** - Track all your document requests

### For Administrators
- 📊 **Dashboard Analytics** - Overview of system activities
- ✅ **Request Processing** - Approve, reject, or complete requests
- 👥 **Resident Management** - Verify and manage resident accounts
- 📣 **Announcement Publishing** - Create and manage announcements
- 🔍 **Complaint Review** - Handle resident complaints
- 📈 **Reports & Statistics** - Generate system reports
- 👮 **Role-Based Access Control** - Admin, Captain, Staff, Secretary roles

### Technical Features
- 🔐 **Secure Authentication** - JWT-based with email verification
- 📧 **Email Notifications** - Automated via Resend
- ☁️ **Cloud Storage** - Cloudflare R2 for documents and images
- 🤖 **Bot Protection** - Cloudflare Turnstile (Captcha)
- ⚡ **Real-time Updates** - WebSocket notifications
- 📱 **Responsive Design** - Works on desktop and mobile
- 🎨 **Modern UI** - Clean, professional interface

---

## ⚡ Quick Start (Use This Template)

### For GitHub Users (Recommended)

1. **Click "Use this template"** button on GitHub (top right)
   - Or fork the repository
   
2. **Clone your new repository:**
```bash
git clone https://github.com/YOUR_USERNAME/your-barangay-system.git
cd your-barangay-system
```

### Manual Setup

1. **Clone the repository**
```bash
git clone https://github.com/SaintedGraci/barangay-smart-system-generic.git
cd barangay-smart-system-generic
```

2. **Configure your barangay information**

Follow the [Configuration Guide](./CONFIGURATION_GUIDE.md) to set up your barangay-specific settings.

Quick setup:
```bash
# Server
cd barangay_server
cp .env.example .env
# Edit .env with your barangay information
npm install

# Client  
cd ../barangay_client
cp .env.example .env
# Edit .env with your configuration
npm install
```

3. **Set up the database**
```bash
cd barangay_server

# Create database and run migrations
npm run setup-db

# Seed initial data (optional)
npm run seed
```

4. **Start the application**

```bash
# Terminal 1: Start server
cd barangay_server
npm run dev

# Terminal 2: Start client
cd barangay_client
npm run dev
```

5. **Access the system**
- Client: http://localhost:5173
- Server API: http://localhost:5000
- Admin Panel: http://localhost:5173/admin/login

---

## 📖 Documentation

- **[Configuration Guide](./CONFIGURATION_GUIDE.md)** - Complete setup instructions
- **[Database Schema](./DATABASE_SCHEMA.sql)** - Database structure
- **[API Documentation](./barangay_server/README.md)** - Backend API reference

---

## 🎨 Customization

### Barangay Branding

1. **Replace the logo:**
   - Put your barangay logo at: `barangay_client/public/bakilidlogo.png`
   - Recommended: 512x512 PNG with transparent background

2. **Update barangay information:**
   - Edit `barangay_server/.env`:
   ```env
   BARANGAY_NAME="Your Barangay Name"
   MUNICIPALITY="Your City"
   PROVINCE="Your Province"
   BARANGAY_EMAIL="contact@yourbarangay.gov.ph"
   ```

3. **Customize colors:**
   - Edit `barangay_client/tailwind.config.js` for theme colors

---

## 🔐 Default Admin Account

After running the setup, log in with:
```
Email: admin@yourbarangay.gov.ph
Password: (set in ADMIN_PASSWORD env variable)
```

**⚠️ Change the default password immediately after first login!**

---

## 🛠️ Technology Stack

### Frontend
- **React** 18+ with Vite
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **Socket.io Client** - Real-time updates
- **Lucide React** - Icons

### Backend
- **Node.js** with Express
- **MySQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **Socket.io** - WebSockets
- **Winston** - Logging
- **Joi** - Validation

### Cloud Services
- **Resend** - Email delivery
- **Cloudflare R2** - File storage
- **Cloudflare Turnstile** - Bot protection

---

## 📂 Project Structure

```
barangay-smart-system-generic/
├── barangay_client/          # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React context
│   │   ├── services/         # API services
│   │   └── assets/           # Static assets
│   ├── public/               # Public files
│   └── package.json
│
├── barangay_server/          # Node.js backend
│   ├── config/               # Configuration files
│   ├── controllers/          # Request handlers
│   ├── models/               # Database models
│   ├── routes/               # API routes
│   ├── services/             # Business logic
│   ├── middleware/           # Custom middleware
│   ├── validators/           # Input validation
│   └── package.json
│
├── CONFIGURATION_GUIDE.md    # Setup instructions
├── DATABASE_SCHEMA.sql       # Database structure
└── README.md                 # This file
```

---

## 🔒 Security Features

- ✅ JWT authentication with refresh tokens
- ✅ Email verification for new accounts
- ✅ Password hashing with bcrypt
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS protection
- ✅ CORS configuration
- ✅ Rate limiting
- ✅ Cloudflare Turnstile (Captcha)
- ✅ Role-based access control (RBAC)
- ✅ Secure file upload validation

---

## 🚢 Deployment

### Recommended Platforms

**Frontend (Client):**
- Vercel (Recommended)
- Netlify
- Railway

**Backend (Server):**
- Railway (Recommended for Philippines)
- Heroku
- DigitalOcean
- AWS

**Database:**
- PlanetScale (MySQL)
- Railway PostgreSQL
- AWS RDS

**File Storage:**
- Cloudflare R2 (Recommended - Free tier available)

See [RAILWAY_DEPLOYMENT_GUIDE.md](./RAILWAY_DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

---

## 🤝 Contributing

This is a generic template designed for Philippine barangays. Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Share your customized version

---

## 📄 License

MIT License - Feel free to use this for your barangay!

---

## 💬 Support

For issues or questions:
1. Check the [Configuration Guide](./CONFIGURATION_GUIDE.md)
2. Review the documentation in each folder
3. Create an issue on GitHub

---

## 🙏 Acknowledgments

This system was originally developed for Barangay Bakilid, Mandaue City and has been genericized for use by other barangays across the Philippines.

---

## 📊 System Requirements

### Minimum
- 2GB RAM
- 10GB Storage
- Node.js 18+
- MySQL 8+

### Recommended
- 4GB RAM
- 20GB Storage
- Node.js 20+
- MySQL 8+
- SSD Storage

---

**Made with ❤️ for Philippine Barangays**

Last Updated: December 2026


---

## 🎯 Why Use This Boilerplate?

- ✅ **Save Development Time** - Complete system ready in hours, not months
- ✅ **Battle-Tested** - Used in production by real barangays
- ✅ **Easy Customization** - Just update environment variables
- ✅ **Modern Stack** - React, Node.js, MySQL, Tailwind CSS
- ✅ **Secure** - Built-in authentication, validation, and security features
- ✅ **Well-Documented** - Step-by-step guides included
- ✅ **Free & Open Source** - MIT License
- ✅ **Community Support** - Active development and updates

---

## 📖 Documentation Index

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Project overview and quick start |
| [CONFIGURATION_GUIDE.md](./CONFIGURATION_GUIDE.md) | Detailed configuration instructions |
| [DATABASE_SETUP_GUIDE.md](./DATABASE_SETUP_GUIDE.md) | Database setup and management |
| [TEMPLATE_CHECKLIST.md](./TEMPLATE_CHECKLIST.md) | Step-by-step customization checklist |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute to this project |
| [LICENSE](./LICENSE) | MIT License details |
