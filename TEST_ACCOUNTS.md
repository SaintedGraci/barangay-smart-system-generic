# 🔐 TEST ACCOUNTS - Quick Reference

## 🌐 URLs
- **Client**: http://localhost:5174
- **Server**: http://localhost:5000
- **Admin Login**: http://localhost:5174/admin-login
- **Resident Login**: http://localhost:5174/login

---

## ✅ WORKING ADMIN & STAFF ACCOUNTS

### 🔧 Super Admin (Full Access)
```
Email: admin@barangaytest.local
Password: admin123
Login URL: http://localhost:5174/admin-login
```

### 🏛️ Barangay Captain
```
Email: captain@barangaytest.local
Password: captain123
Login URL: http://localhost:5174/admin-login
```

### 📋 Secretary
```
Email: secretary@barangaytest.local
Password: secretary123
Login URL: http://localhost:5174/admin-login
```

### 👥 Staff
```
Email: staff@barangaytest.local
Password: staff123
Login URL: http://localhost:5174/admin-login
```

---

## 🏘️ CREATE YOUR OWN RESIDENT ACCOUNT

Since no resident accounts exist yet, you can register a new one:

1. Go to http://localhost:5174/register
2. Fill out the registration form
3. Upload valid ID and proof of residency (any image files work for testing)
4. Submit registration
5. Login as admin to approve your account
6. Then login as the resident

---

## ✅ WHAT'S BEEN FIXED

- ✅ Website title: "Barangay Smart System"
- ✅ Logo: barangaylogo.png
- ✅ Turnstile/captcha: **DISABLED** (SKIP_TURNSTILE=true)
- ✅ Email addresses: Updated to @barangaytest.local
- ✅ CORS: Fixed for port 5174
- ✅ API URL: Fixed to include /api
- ✅ No "Bakilid" references in UI

---

## 🧪 Testing Steps

1. **Refresh browser** at http://localhost:5174
2. Click "Admin Login" or go to http://localhost:5174/admin-login
3. Login with: `admin@barangaytest.local` / `admin123`
4. ✅ Should see admin dashboard
5. ✅ No captcha/Turnstile should appear
6. ✅ Title shows "Barangay Smart System"

---

## 📝 Notes

- All passwords remain: `admin123`, `captain123`, `secretary123`, `staff123`
- Turnstile is **completely bypassed** in development mode
- Resident accounts require registration + admin approval
- Database: `barangay_system_test`
- Email domain: `@barangaytest.local`

**Everything is ready to test!** 🎉
