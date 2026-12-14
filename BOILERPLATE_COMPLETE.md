# Barangay Smart System - Generic Boilerplate Complete ✅

**Repository:** https://github.com/SaintedGraci/barangay-smart-system-generic

## Status: READY FOR USE

This repository is now a **fully generic boilerplate** for any Philippine barangay to use. All Barangay Bakilid-specific references have been removed and the system is ready for customization.

---

## What Was Changed

### 1. **Removed All Bakilid References**
- ✅ Changed "Barangay Bakilid" → "Your Barangay" in all UI text
- ✅ Renamed `bakilidlogo.png` → `barangaylogo.png`
- ✅ Updated email domain from `@bakilid.local` → `@example.local`
- ✅ Genericized all landing page, login, register, and dashboard text
- ✅ Updated page title from "Brgy. Bakilid" → "Barangay Smart System"

### 2. **Made Turnstile Optional for Local Development**
- ✅ Added `SKIP_TURNSTILE=true` environment variable
- ✅ Made `turnstileToken` optional in `authValidators.js`
- ✅ Bypassed Turnstile check in development mode in `registerpage.jsx`
- ✅ Updated `turnstile.js` config to check environment

### 3. **Fixed Technical Issues**
- ✅ Fixed template literal parsing errors in `registerpage.jsx` (Vite 8 oxc parser compatibility)
- ✅ Fixed email validation issues (removed spaces from domain)
- ✅ Updated CORS settings to include localhost:5174
- ✅ Genericized health check endpoint

### 4. **Added Documentation**
- ✅ `README.md` - Complete project overview
- ✅ `CONFIGURATION_GUIDE.md` - Step-by-step customization instructions
- ✅ `DATABASE_SETUP_GUIDE.md` - Database setup instructions
- ✅ `TEMPLATE_CHECKLIST.md` - Customization checklist
- ✅ `LOCAL_TESTING_GUIDE.md` - Local development guide
- ✅ `TEST_ACCOUNTS.md` - Default test accounts
- ✅ `CONTRIBUTING.md` - Contribution guidelines
- ✅ `BOILERPLATE_INFO.md` - Boilerplate information

---

## Quick Start for New Barangays

### 1. Clone the Repository
```bash
git clone https://github.com/SaintedGraci/barangay-smart-system-generic.git
cd barangay-smart-system-generic
```

### 2. Customize for Your Barangay
Follow the **CONFIGURATION_GUIDE.md** to:
- Replace logo with your barangay logo
- Update barangay name throughout the system
- Configure environment variables
- Set up your database

### 3. Set Up Database
```bash
# Create database
CREATE DATABASE your_barangay_db;

# Run DATABASE_SCHEMA.sql
mysql -u root -p your_barangay_db < DATABASE_SCHEMA.sql

# Or use the seed script
cd barangay_server
npm run seed
```

### 4. Install Dependencies
```bash
# Server
cd barangay_server
npm install

# Client
cd ../barangay_client
npm install
```

### 5. Configure Environment Variables
```bash
# Copy example files
cp barangay_server/.env.example barangay_server/.env
cp barangay_client/.env.example barangay_client/.env

# Edit with your settings
# For local dev, set SKIP_TURNSTILE=true in server .env
```

### 6. Run Locally
```bash
# Terminal 1 - Server
cd barangay_server
npm run dev

# Terminal 2 - Client
cd barangay_client
npm run dev
```

### 7. Test with Default Accounts
See **TEST_ACCOUNTS.md** for default login credentials:
- Admin: `admin@barangaytest.local` / `admin123`
- Captain: `captain@barangaytest.local` / `captain123`
- Secretary: `secretary@barangaytest.local` / `secretary123`
- Staff: `staff@barangaytest.local` / `staff123`

---

## Features Included

### For Residents
- ✅ Self-registration with document upload
- ✅ Email verification system
- ✅ Document request system (Barangay Clearance, Certificates, etc.)
- ✅ Complaint filing system
- ✅ Announcement feed
- ✅ Profile management
- ✅ Real-time notifications

### For Barangay Officials
- ✅ Admin dashboard with analytics
- ✅ Resident management
- ✅ Document request processing
- ✅ Complaint management
- ✅ Announcement posting with image upload
- ✅ User role management (Admin, Captain, Secretary, Staff)
- ✅ System logs and audit trail

### Technical Features
- ✅ Role-Based Access Control (RBAC)
- ✅ JWT authentication
- ✅ File upload with Cloudinary integration
- ✅ Real-time notifications with Socket.IO
- ✅ Email notifications with Resend
- ✅ Responsive design (mobile-friendly)
- ✅ Security best practices (Helmet.js, rate limiting, input validation)
- ✅ Optional Cloudflare Turnstile for production

---

## Technology Stack

### Backend
- Node.js + Express.js
- MySQL database
- JWT authentication
- Socket.IO for real-time features
- Cloudinary for file storage
- Resend for email notifications

### Frontend
- React 18+ with Vite
- React Router for navigation
- Axios for API calls
- TailwindCSS for styling
- Socket.IO client for real-time updates

---

## Deployment Ready

This boilerplate is configured for deployment to:
- ✅ Railway.app (recommended for backend)
- ✅ Vercel (recommended for frontend)
- ✅ Or any Node.js hosting provider

See deployment guides in the documentation.

---

## Local Testing Results ✅

**Tested on:** December 14, 2026

### Registration Flow
- ✅ Registration form loads correctly
- ✅ All form fields validate properly
- ✅ File uploads work (Valid ID, Proof of Residency, Selfie)
- ✅ Turnstile bypass works in development mode
- ✅ Email validation accepts `@example.local` domain
- ✅ Registration completes successfully

### Login Flow
- ✅ Admin login page works
- ✅ All test accounts can log in
- ✅ JWT tokens generated correctly
- ✅ Role-based redirects work

### UI/UX
- ✅ No "Bakilid" references visible anywhere
- ✅ Generic logo displays correctly
- ✅ Page title shows "Barangay Smart System"
- ✅ All text is generic and customizable

---

## Support & Customization

Need help customizing for your barangay?
1. Read the **CONFIGURATION_GUIDE.md**
2. Check **TEMPLATE_CHECKLIST.md** for a complete customization checklist
3. See **LOCAL_TESTING_GUIDE.md** for development workflow

---

## License

MIT License - Free to use and customize for any Philippine barangay.

---

## Credits

Built from the original Barangay Bakilid Smart System.
Genericized and prepared as a boilerplate for reusable deployment.

---

**Repository:** https://github.com/SaintedGraci/barangay-smart-system-generic

**Last Updated:** December 14, 2026
**Version:** 1.0.0 (Generic Boilerplate)
