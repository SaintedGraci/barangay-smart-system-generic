# Barangay Smart System - Configuration Guide

This guide will help you configure the system for your specific barangay.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Environment Variables](#environment-variables)
3. [Barangay Branding](#barangay-branding)
4. [Database Setup](#database-setup)
5. [Email Configuration](#email-configuration)
6. [Cloud Storage Setup](#cloud-storage-setup)
7. [Security Configuration](#security-configuration)

---

## Quick Start

### 1. Server Configuration

```bash
cd barangay_server
cp .env.example .env
# Edit .env with your barangay's information
```

### 2. Client Configuration

```bash
cd barangay_client
cp .env.example .env
# Edit .env with your configuration
```

---

## Environment Variables

### Critical Variables to Configure

#### Barangay Information
```env
BARANGAY_NAME="Barangay Example"
MUNICIPALITY="Example City"
PROVINCE="Example Province"
BARANGAY_EMAIL="contact@example.gov.ph"
```

#### Database
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_secure_password
DB_NAME=barangay_system
```

#### JWT Secrets
Generate strong random secrets:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Then set:
```env
JWT_SECRET=your_generated_secret
JWT_REFRESH_SECRET=another_generated_secret
```

---

## Barangay Branding

### Logo Replacement

1. Replace the logo file at:
   - `barangay_client/public/bakilidlogo.png`
   
2. Recommended logo specifications:
   - Format: PNG with transparent background
   - Size: 512x512 pixels minimum
   - File size: Under 100KB

### Color Scheme

The system uses Tailwind CSS. To customize colors, edit:
- `barangay_client/tailwind.config.js`

### Barangay Name in UI

The system will automatically use the `BARANGAY_NAME` from your environment variables throughout the interface.

---

## Database Setup

### 1. Create Database

```sql
CREATE DATABASE barangay_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Run Migrations

```bash
cd barangay_server
npm install
npm run setup-db
```

### 3. Seed Initial Data

```bash
npm run seed
```

This will create:
- Default admin accounts
- Initial system settings with your barangay information
- Sample data (optional - you can skip this in production)

---

## Email Configuration

### Using Resend (Recommended)

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain
3. Get your API key
4. Configure in `.env`:

```env
RESEND_API_KEY=re_your_key_here
EMAIL_FROM=noreply@yourbarangay.gov.ph
EMAIL_FROM_NAME="Your Barangay Name"
```

### Email Templates

Email templates will automatically use your barangay name and contact information from the environment variables.

---

## Cloud Storage Setup

### Cloudflare R2 (Recommended for Philippines)

1. Sign up at [cloudflare.com](https://cloudflare.com)
2. Navigate to R2 Object Storage
3. Create a bucket
4. Generate access credentials

Configure in `.env`:
```env
R2_ACCOUNT_ID=your_account_id
R2_ACCESS_KEY_ID=your_access_key
R2_SECRET_ACCESS_KEY=your_secret_key
R2_BUCKET_NAME=your-barangay-documents
R2_PUBLIC_URL=https://your-custom-domain.com
```

### Custom Domain (Optional but Recommended)

1. In Cloudflare R2, go to your bucket settings
2. Click "Connect Domain"
3. Add a subdomain (e.g., `cdn.yourbarangay.gov.ph`)
4. Update `R2_PUBLIC_URL` with your custom domain

---

## Security Configuration

### 1. Turnstile (Captcha)

1. Go to [Cloudflare Turnstile](https://dash.cloudflare.com/)
2. Create a new site
3. Get your site key and secret key
4. Configure:

**Server (.env):**
```env
TURNSTILE_SECRET_KEY=your_secret_key
```

**Client (.env):**
```env
VITE_TURNSTILE_SITE_KEY=your_site_key
```

### 2. CORS Configuration

Update allowed origins in server `.env`:
```env
CORS_ORIGIN=https://yourbarangay.gov.ph,https://www.yourbarangay.gov.ph
```

### 3. HTTPS in Production

```env
FORCE_HTTPS=true
CLIENT_URL=https://yourbarangay.gov.ph
```

---

## Default Admin Account

After running the setup, log in with:

```
Email: admin@yourbarangay.gov.ph (or the email you set in ADMIN_EMAIL)
Password: (the password you set in ADMIN_PASSWORD)
```

**⚠️ IMPORTANT:** Change the default admin password immediately after first login!

---

## Weather Widget (Optional)

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get a free API key
3. Configure:

```env
OPENWEATHER_API_KEY=your_api_key
WEATHER_LOCATION="YourCity,PH"
```

---

## Troubleshooting

### Database Connection Failed
- Check that MySQL is running
- Verify database credentials
- Ensure database exists

### Email Not Sending
- Verify Resend API key
- Check domain verification status
- Review email logs in server console

### File Upload Errors
- Verify R2 credentials
- Check bucket permissions
- Ensure R2_PUBLIC_URL is correct

### Cannot Access Admin Panel
- Verify default admin account was created
- Check database Users table
- Try running `npm run seed` again

---

## Need Help?

For issues and questions:
1. Check the [README.md](./README.md)
2. Review server logs: `barangay_server/logs/`
3. Create an issue on GitHub

---

**Last Updated:** December 2026
