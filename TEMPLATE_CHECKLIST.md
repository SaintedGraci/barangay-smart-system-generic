# ✅ Template Customization Checklist

Use this checklist when setting up the Barangay Smart System for a new barangay.

---

## 📋 Pre-Installation

- [ ] Node.js 18+ installed
- [ ] MySQL 8+ installed and running
- [ ] Git installed
- [ ] Code editor ready (VS Code recommended)
- [ ] GitHub account (optional, for version control)

---

## 🔧 Configuration

### Server Environment (.env)

- [ ] Copy `barangay_server/.env.example` to `barangay_server/.env`
- [ ] Set `BARANGAY_NAME` to your barangay name
- [ ] Set `MUNICIPALITY` to your city/municipality
- [ ] Set `PROVINCE` to your province
- [ ] Set `BARANGAY_EMAIL` to official email
- [ ] Set `BARANGAY_CONTACT` to official contact number
- [ ] Set `OFFICE_ADDRESS` to office address
- [ ] Configure `DB_*` database credentials
- [ ] Generate and set `JWT_SECRET` (use: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`)
- [ ] Generate and set `JWT_REFRESH_SECRET`
- [ ] Set `CLIENT_URL` to your frontend URL
- [ ] Configure `RESEND_API_KEY` for emails
- [ ] Configure Cloudflare R2 credentials
- [ ] Configure `TURNSTILE_SECRET_KEY`
- [ ] (Optional) Set `OPENWEATHER_API_KEY` and `WEATHER_LOCATION`

### Client Environment (.env)

- [ ] Copy `barangay_client/.env.example` to `barangay_client/.env`
- [ ] Set `VITE_API_URL` to backend URL
- [ ] Set `VITE_TURNSTILE_SITE_KEY`
- [ ] Set `VITE_BARANGAY_NAME`
- [ ] Set `VITE_MUNICIPALITY`
- [ ] Set `VITE_PROVINCE`

---

## 🎨 Branding

- [ ] Replace `barangay_client/public/bakilidlogo.png` with your logo
  - Format: PNG with transparent background
  - Size: 512x512 pixels minimum
  - File size: Under 100KB
- [ ] Update `barangay_client/public/favicon.svg` with your icon
- [ ] (Optional) Customize colors in `barangay_client/tailwind.config.js`

---

## 🗄️ Database Setup

- [ ] Create MySQL database: `barangay_system`
- [ ] Run: `cd barangay_server && npm install`
- [ ] Run: `npm run setup-db` (creates tables)
- [ ] (Optional) Run: `npm run seed` (creates test data)
- [ ] Verify tables were created

---

## 📦 Installation

### Server

- [ ] `cd barangay_server`
- [ ] `npm install`
- [ ] Check for any installation errors
- [ ] Test server starts: `npm run dev`
- [ ] Verify server runs on port 5000

### Client

- [ ] `cd barangay_client`
- [ ] `npm install`
- [ ] Check for any installation errors
- [ ] Test client starts: `npm run dev`
- [ ] Verify client runs on port 5173

---

## 🧪 Testing

- [ ] Access client at http://localhost:5173
- [ ] Homepage loads correctly
- [ ] Logo displays properly
- [ ] Barangay name shows correctly
- [ ] Try resident registration
- [ ] Check email verification works
- [ ] Test admin login with default credentials
- [ ] Verify admin dashboard loads
- [ ] Test document request flow
- [ ] Check file uploads work
- [ ] Test notifications
- [ ] Try complaint submission
- [ ] Check announcements system

---

## 🔐 Security

- [ ] Change default admin password immediately!
- [ ] Remove or modify test accounts
- [ ] Review and update CORS settings
- [ ] Enable HTTPS in production
- [ ] Set strong JWT secrets (never reuse examples)
- [ ] Configure rate limiting
- [ ] Set up database backups
- [ ] Review file upload security
- [ ] Enable SQL query logging (development only)

---

## 📱 Production Deployment

### Pre-Deployment

- [ ] Set `NODE_ENV=production`
- [ ] Update `CLIENT_URL` to production domain
- [ ] Update `CORS_ORIGIN` with production URLs
- [ ] Set `FORCE_HTTPS=true`
- [ ] Review all environment variables
- [ ] Build client: `npm run build`
- [ ] Test production build locally

### Database

- [ ] Create production database
- [ ] Run migrations on production
- [ ] Set up automated backups
- [ ] Configure connection pooling
- [ ] Enable SSL connections (if available)

### File Storage

- [ ] Configure Cloudflare R2 bucket
- [ ] Set up custom domain for R2
- [ ] Test file upload/download
- [ ] Configure CDN (optional)

### Email

- [ ] Verify domain with Resend
- [ ] Test email sending
- [ ] Configure SPF/DKIM records
- [ ] Set up email templates

### Monitoring

- [ ] Set up error logging
- [ ] Configure uptime monitoring
- [ ] Set up performance monitoring
- [ ] Configure backup alerts

---

## 📚 Documentation

- [ ] Update README with your specific setup notes
- [ ] Document any custom features added
- [ ] Create user guide for residents
- [ ] Create admin guide for staff
- [ ] Document deployment process

---

## 🎓 Training

- [ ] Train admin staff on the system
- [ ] Create training materials
- [ ] Set up support process
- [ ] Document common issues and solutions

---

## 🚀 Launch

- [ ] Announce to residents
- [ ] Provide access instructions
- [ ] Set up support channel
- [ ] Monitor for issues
- [ ] Gather feedback

---

## 📊 Post-Launch

- [ ] Monitor system performance
- [ ] Review error logs
- [ ] Check database growth
- [ ] Review security logs
- [ ] Plan regular maintenance
- [ ] Schedule backups

---

## ✅ All Done!

Congratulations! Your Barangay Smart System is now live! 🎉

Remember to:
- Keep the system updated
- Regularly backup data
- Monitor for security issues
- Listen to user feedback
- Share improvements with the community

---

**Need help?** Check the [CONFIGURATION_GUIDE.md](./CONFIGURATION_GUIDE.md) or create an issue on GitHub.
