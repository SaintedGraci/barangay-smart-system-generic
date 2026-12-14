# 🗄️ Database Setup Guide

Complete guide for setting up the database for your Barangay Smart System.

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Creation](#database-creation)
3. [Running Migrations](#running-migrations)
4. [Seeding Initial Data](#seeding-initial-data)
5. [Verification](#verification)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software
- **MySQL 8.0+** or **MariaDB 10.5+**
- **Node.js 18+**
- Access to MySQL command line or GUI tool (MySQL Workbench, phpMyAdmin, etc.)

### Database User Permissions
Your MySQL user needs the following permissions:
```sql
CREATE, ALTER, DROP, SELECT, INSERT, UPDATE, DELETE, INDEX, REFERENCES
```

---

## Database Creation

### Option 1: Using MySQL Command Line

1. **Login to MySQL:**
```bash
mysql -u root -p
```

2. **Create the database:**
```sql
CREATE DATABASE barangay_system 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;
```

3. **Create a dedicated user (recommended):**
```sql
CREATE USER 'barangay_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON barangay_system.* TO 'barangay_user'@'localhost';
FLUSH PRIVILEGES;
```

4. **Exit MySQL:**
```sql
EXIT;
```

### Option 2: Using phpMyAdmin or MySQL Workbench

1. Open your MySQL GUI tool
2. Create new database: `barangay_system`
3. Set charset: `utf8mb4`
4. Set collation: `utf8mb4_unicode_ci`

---

## Running Migrations

### Automatic Setup (Recommended)

The system includes an automatic migration script that creates all tables and initial data:

```bash
cd barangay_server
npm run setup-db
```

This command will:
- ✅ Create all required tables
- ✅ Set up foreign key relationships
- ✅ Create indexes for performance
- ✅ Insert default system settings with your barangay information

### Manual Setup (Alternative)

If automatic setup fails, you can run the SQL file manually:

```bash
mysql -u your_username -p barangay_system < DATABASE_SCHEMA.sql
```

---

## Seeding Initial Data

### What Gets Seeded

The seed script creates:
- **Admin Accounts:** Default administrator, captain, and staff users
- **System Settings:** Barangay information from your environment variables
- **Sample Data:** (Optional) Example residents and requests for testing

### Running the Seed Script

```bash
cd barangay_server
npm run seed
```

### Default Admin Credentials

After seeding, you can login with:

```
Email: admin@yourbarangay.gov.ph
(or the email you set in ADMIN_EMAIL environment variable)

Password: change_this_password_immediately
(or the password you set in ADMIN_PASSWORD environment variable)
```

**⚠️ CRITICAL:** Change the admin password immediately after first login!

---

## Database Schema Overview

### Core Tables

#### Users Table
Stores all user accounts (residents, admins, staff)
- `id` - Primary key
- `username` - Unique username
- `email` - Unique email address
- `password` - Hashed password (bcrypt)
- `role` - User role (resident, admin, captain, staff, secretary)
- `isVerified` - Email verification status
- `verificationCode` - 6-digit verification code
- `verificationCodeExpires` - Code expiration time

#### Residents Table
Stores resident profile information
- `id` - Primary key
- `UserId` - Foreign key to Users table
- `firstName`, `middleName`, `lastName` - Name fields
- `dateOfBirth` - Birth date
- `gender` - Gender
- `civilStatus` - Marital status
- `contactNumber` - Phone number
- `purok` - Purok/Zone
- `address` - Full address
- `citizenship` - Nationality
- `validId` - Uploaded ID document URL
- `proofOfResidency` - Uploaded proof document URL
- `profilePicture` - Profile photo URL
- `emergencyContact` - Emergency contact info (JSON)

#### Requests Table
Document request records
- `id` - Primary key
- `ResidentId` - Foreign key to Residents table
- `documentType` - Type of document requested
- `purpose` - Purpose of request
- `status` - pending, processing, approved, ready, completed, rejected
- `processedBy` - Admin user who processed
- `processedAt` - Processing timestamp
- `notes` - Admin notes
- `pickupDate` - Scheduled pickup date
- `paymentStatus` - unpaid, paid, exempted
- `paymentAmount` - Fee amount

#### Complaints Table
Complaint records
- `id` - Primary key
- `ResidentId` - Foreign key to Residents table
- `subject` - Complaint subject
- `description` - Detailed description
- `category` - Complaint category
- `status` - pending, investigating, resolved, closed
- `priority` - low, medium, high, urgent
- `assignedTo` - Admin user assigned
- `resolution` - Resolution notes

#### Announcements Table
Barangay announcements
- `id` - Primary key
- `title` - Announcement title
- `content` - Announcement body
- `category` - news, event, alert, advisory
- `priority` - normal, important, urgent
- `author` - User who created it
- `publishDate` - Publication date
- `expiryDate` - Expiration date
- `imageUrl` - Featured image
- `isPinned` - Pin to top flag

#### Notifications Table
User notifications
- `id` - Primary key
- `UserId` - Foreign key to Users table
- `type` - Notification type
- `title` - Notification title
- `message` - Notification message
- `isRead` - Read status
- `link` - Action link

#### Officials Table
Barangay officials roster
- `id` - Primary key
- `name` - Official name
- `position` - Position title
- `term` - Term period
- `contactNumber` - Contact info
- `photo` - Photo URL

#### SystemSettings Table
Configuration key-value pairs
- `key` - Setting identifier
- `value` - Setting value
- `type` - Data type (string, number, boolean)
- `label` - Display label
- `category` - Setting category
- `description` - Setting description

---

## Verification

### Check Tables Were Created

```sql
USE barangay_system;
SHOW TABLES;
```

You should see:
```
+---------------------------+
| Tables_in_barangay_system |
+---------------------------+
| Announcements             |
| Complaints                |
| Notifications             |
| Officials                 |
| Requests                  |
| Residents                 |
| SystemSettings            |
| Users                     |
+---------------------------+
```

### Check Admin User Was Created

```sql
SELECT id, username, email, role, isVerified 
FROM Users 
WHERE role = 'admin';
```

### Check System Settings

```sql
SELECT `key`, `value` 
FROM SystemSettings 
WHERE category = 'barangay';
```

This should show your barangay information from environment variables.

---

## Troubleshooting

### Error: "Access denied for user"

**Solution:** Check your database credentials in `.env`:
```env
DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=barangay_system
```

### Error: "Database does not exist"

**Solution:** Create the database first:
```sql
CREATE DATABASE barangay_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Error: "Table already exists"

**Solution:** Drop and recreate the database:
```bash
# WARNING: This deletes all data!
mysql -u root -p -e "DROP DATABASE IF EXISTS barangay_system; CREATE DATABASE barangay_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
npm run setup-db
```

### Migration Script Fails

**Solution 1:** Check MySQL version
```bash
mysql --version
# Should be 8.0 or higher
```

**Solution 2:** Run SQL file manually
```bash
mysql -u your_username -p barangay_system < DATABASE_SCHEMA.sql
```

**Solution 3:** Check error logs
```bash
cd barangay_server
# Check the console output for specific error messages
```

### Cannot Connect to Database

**Checklist:**
- ✅ MySQL service is running: `sudo service mysql status`
- ✅ Firewall allows MySQL (port 3306)
- ✅ Database exists: `SHOW DATABASES;`
- ✅ User has permissions: `SHOW GRANTS FOR 'your_user'@'localhost';`
- ✅ `.env` file has correct credentials

---

## Database Maintenance

### Backup Database

```bash
# Full backup
mysqldump -u your_username -p barangay_system > backup_$(date +%Y%m%d).sql

# Tables only (no data)
mysqldump -u your_username -p --no-data barangay_system > schema_backup.sql
```

### Restore Database

```bash
mysql -u your_username -p barangay_system < backup_20261214.sql
```

### Reset Database (Development Only)

```bash
# WARNING: Deletes all data!
cd barangay_server
npm run reset-db
npm run setup-db
npm run seed
```

---

## Production Considerations

### Security

1. **Use strong passwords:**
```sql
CREATE USER 'barangay_user'@'localhost' 
IDENTIFIED BY 'very_long_random_password_here';
```

2. **Restrict user permissions:**
```sql
-- Remove dangerous permissions in production
REVOKE DROP, ALTER ON barangay_system.* FROM 'barangay_user'@'localhost';
```

3. **Enable SSL connections:**
```env
DB_SSL=true
```

### Performance

1. **Regular maintenance:**
```sql
OPTIMIZE TABLE Requests;
OPTIMIZE TABLE Notifications;
```

2. **Monitor slow queries:**
```sql
SET GLOBAL slow_query_log = 'ON';
SET GLOBAL long_query_time = 2;
```

3. **Regular backups:**
```bash
# Set up daily automated backups
0 2 * * * /usr/bin/mysqldump -u backup_user -p'password' barangay_system > /backups/barangay_$(date +\%Y\%m\%d).sql
```

---

## Migration History

If you need to track database changes over time:

```sql
CREATE TABLE schema_migrations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  version VARCHAR(255) NOT NULL UNIQUE,
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  description TEXT
);
```

---

## Need Help?

- Check the [Configuration Guide](./CONFIGURATION_GUIDE.md)
- Review [DATABASE_SCHEMA.sql](./DATABASE_SCHEMA.sql)
- Create an issue on GitHub

---

**Last Updated:** December 2026
