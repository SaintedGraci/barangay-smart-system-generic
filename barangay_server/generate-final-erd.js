import sequelize from './config/db.js';
import User from './models/user.js';
import Resident from './models/resident.js';
import Request from './models/request.js';
import Announcement from './models/announcement.js';
import Notification from './models/notification.js';
import Complaint from './models/complaint.js';
import Official from './models/official.js';
import RevokedToken from './models/revokedToken.js';
import PasswordResetToken from './models/passwordResetToken.js';

console.log('\n🎨 Generating Final ERD for dbdiagram.io...\n');

const dbml = `
// ============================================================================
// BARANGAY BAKILID SMART DOCUMENT SYSTEM - FINAL DATABASE SCHEMA
// ============================================================================
// Generated: ${new Date().toISOString()}
// For: https://dbdiagram.io/
// 
// Instructions:
// 1. Copy everything below this line
// 2. Go to https://dbdiagram.io/
// 3. Click "New Diagram"
// 4. Paste this code
// 5. Click "Arrange" for auto-layout
// ============================================================================

Project BarangayBakilidSystem {
  database_type: 'MySQL'
  Note: '''
    # Barangay Bakilid Smart Document System
    Complete database schema with all relationships
    
    **Key Features:**
    - User authentication & authorization (RBAC)
    - Resident management with selfie verification
    - Document request tracking
    - Real-time notifications (Socket.IO)
    - Announcement system with reactions
    - Complaint management
    - Email verification & password reset
    - Image optimization (Cloudflare R2)
    - Audit logging
  '''
}

// ============================================================================
// CORE USER MANAGEMENT
// ============================================================================

Table Users {
  id int [pk, increment]
  fullName varchar(255)
  username varchar(50) [unique, not null]
  email varchar(100) [unique, not null]
  password varchar(255) [not null]
  contactNumber varchar(20)
  role enum('resident','admin','secretary','captain','staff') [not null, default: 'resident']
  status enum('active','inactive') [default: 'active']
  isVerified boolean [default: false, note: 'Admin verification status']
  emailVerificationCode varchar(10) [null, note: 'Email verification code']
  emailVerificationExpiry datetime [null, note: 'Code expiry time']
  isEmailVerified boolean [default: false, note: 'Email verification status']
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    email
    username
    role
    isVerified
    status
  }
  
  Note: 'Central authentication table. Resident users link to Residents table.'
}

Table Residents {
  id int [pk, increment]
  UserId int [ref: > Users.id, not null, unique]
  firstName varchar(100) [not null]
  middleName varchar(100)
  lastName varchar(100) [not null]
  suffix varchar(20)
  dateOfBirth date [not null]
  placeOfBirth varchar(255)
  gender enum('Male','Female','Other') [not null]
  civilStatus enum('Single','Married','Widowed','Separated','Divorced')
  occupation varchar(100)
  monthlyIncome decimal(10,2)
  gmail varchar(255) [unique, note: 'For email notifications']
  contactNumber varchar(20) [not null]
  emergencyContact varchar(100)
  emergencyContactNumber varchar(20)
  validIdPath varchar(255) [note: 'Valid ID image URL']
  proofOfResidencyPath varchar(255) [note: 'Proof of residency image URL']
  selfieUrl varchar(255) [note: 'Selfie for identity verification (TASK18)']
  houseNumber varchar(50)
  street varchar(100)
  purok varchar(50)
  barangay varchar(100) [default: 'Bakilid']
  city varchar(100) [default: 'Mandaue City']
  province varchar(100) [default: 'Cebu']
  zipCode varchar(10)
  yearsOfResidency int
  voterStatus enum('Registered','Not Registered')
  precinctNumber varchar(50)
  emergencyMedicalInfo text
  verificationStatus enum('pending','verified','rejected') [default: 'pending']
  rejectionReason text [null, note: 'Reason for rejection if applicable']
  verificationDate datetime
  verifiedBy int [ref: > Users.id]
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    UserId
    (lastName, firstName)
    verificationStatus
    barangay
    gmail
  }
  
  Note: 'Complete resident profile with address, documents, and verification status'
}

// ============================================================================
// DOCUMENT REQUESTS & SERVICES
// ============================================================================

Table DocumentServices {
  id int [pk, increment]
  name varchar(255) [unique, not null, note: 'Document/service name']
  description text [note: 'Description of the document/service']
  category varchar(100) [note: 'Category grouping']
  processingFee decimal(10,2) [default: 0.00, note: 'Fee in pesos']
  isFree boolean [default: false]
  processingDays int [default: 3, note: 'Standard processing time']
  isAvailable boolean [default: true]
  allowOnlineRequest boolean [default: true]
  requiresVerification boolean [default: true]
  requiresApproval boolean [default: true]
  priority int [default: 100, note: 'Sort order']
  maxRequests int [null, note: 'Max requests per resident']
  notes text
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    category
    isAvailable
    priority
  }
  
  Note: 'Dynamic document services configuration (TASK15)'
}

Table Requests {
  id int [pk, increment]
  DocumentServiceId int [ref: > DocumentServices.id, not null]
  ResidentId int [ref: > Residents.id, not null]
  documentType varchar(255)
  purpose text [not null]
  status enum('Pending','Under Review','Processing','Ready for Release','Rejected','Completed') [default: 'Pending']
  requestDate date [default: \`now()\`]
  requestedDate datetime [default: \`now()\`]
  releaseDate date
  rejectionReason text
  additionalInfo text
  processedBy int [ref: > Users.id]
  processingFee decimal(10,2) [default: 0.00]
  paymentStatus enum('Unpaid','Paid','Waived') [default: 'Unpaid']
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    ResidentId
    DocumentServiceId
    status
    requestDate
    processedBy
  }
  
  Note: 'Document request tracking with status workflow'
}

// ============================================================================
// ANNOUNCEMENTS & COMMUNITY
// ============================================================================

Table Announcements {
  id int [pk, increment]
  title varchar(255) [not null]
  description text [not null]
  imagePath varchar(255) [note: 'Original/legacy image']
  thumbnailUrl varchar(255) [note: 'Optimized 400w (TASK11)']
  mediumUrl varchar(255) [note: 'Optimized 800w (TASK11)']
  largeUrl varchar(255) [note: 'Optimized 1200w (TASK11)']
  isPinned boolean [default: false, note: 'Pin to top (TASK10)']
  category enum('General','Emergency','Important','Events','Advisories') [default: 'General', note: 'TASK10']
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    isPinned
    category
    createdAt
  }
  
  Note: 'Official barangay announcements with responsive images'
}

Table AnnouncementReactions {
  id int [pk, increment]
  announcementId int [ref: > Announcements.id, not null]
  userId int [ref: > Users.id, not null]
  type enum('helpful','like') [default: 'helpful']
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    (announcementId, userId) [unique, name: 'unique_reaction']
    announcementId
    userId
  }
  
  Note: 'User reactions on announcements (likes only - comments removed)'
}

Table images {
  id int [pk, increment]
  original_name varchar(255) [not null, note: 'Original filename']
  r2_key varchar(500) [unique, not null, note: 'Cloudflare R2 key']
  url varchar(1000) [not null, note: 'Public CDN URL']
  width int [note: 'Width after optimization']
  height int [note: 'Height after optimization']
  size int [not null, note: 'File size in bytes']
  mimetype varchar(50) [default: 'image/webp']
  category varchar(100) [note: 'announcements, documents, profiles, etc.']
  related_type varchar(100) [note: 'Announcement, Resident, Request, etc.']
  related_id int [note: 'ID of related entity']
  uploaded_by int [ref: > Users.id]
  is_deleted boolean [default: false]
  created_at timestamp [default: \`now()\`]
  updated_at timestamp [default: \`now()\`]
  
  Indexes {
    r2_key
    category
    (related_type, related_id)
    uploaded_by
    created_at
  }
  
  Note: 'Cloudflare R2 optimized image metadata (TASK8)'
}

// ============================================================================
// COMPLAINTS & FEEDBACK
// ============================================================================

Table Complaints {
  id int [pk, increment]
  ResidentId int [ref: > Residents.id, not null]
  category varchar(100) [not null]
  subject varchar(255) [not null]
  description text [not null]
  location varchar(255)
  status enum('Open','Under Investigation','In Progress','Resolved','Closed') [default: 'Open']
  priority enum('Low','Medium','High','Urgent') [default: 'Medium']
  assignedTo int [ref: > Users.id]
  resolution text
  resolvedAt datetime
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    ResidentId
    status
    priority
    assignedTo
    category
  }
  
  Note: 'Resident complaints and issue tracking'
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================

Table Notifications {
  id int [pk, increment]
  UserId int [ref: > Users.id, not null]
  type varchar(50) [not null, note: 'DOCUMENT_READY_FOR_PICKUP, etc.']
  title varchar(255) [not null]
  message text [not null]
  data json [note: 'Additional metadata']
  read boolean [default: false]
  readAt datetime
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    UserId
    type
    read
    createdAt
  }
  
  Note: 'Real-time notifications via Socket.IO'
}

// ============================================================================
// SECURITY & AUTHENTICATION
// ============================================================================

Table RevokedTokens {
  id int [pk, increment]
  token text [not null]
  userId int [ref: > Users.id]
  revokedAt timestamp [default: \`now()\`]
  reason varchar(255)
  expiresAt datetime [not null]
  
  Indexes {
    userId
    revokedAt
    expiresAt
  }
  
  Note: 'JWT token blacklist for logout/security'
}

Table password_reset_tokens {
  id int [pk, increment]
  UserId int [ref: > Users.id, not null]
  token varchar(255) [unique, not null, note: 'Plain token sent to user']
  tokenHash varchar(255) [not null, note: 'SHA256 hash for security']
  expiresAt datetime [not null, note: '30 minute expiration']
  used boolean [default: false, not null]
  usedAt datetime [null]
  ipAddress varchar(45) [note: 'IP for security audit']
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    UserId
    token
    tokenHash
    expiresAt
    used
  }
  
  Note: 'Password reset tokens with SHA-256 hashing (TASK19)'
}

// ============================================================================
// RBAC - ROLE-BASED ACCESS CONTROL (TASK15)
// ============================================================================

Table permissions {
  id int [pk, increment]
  key varchar(100) [unique, not null, note: 'e.g. complaints.view']
  label varchar(255) [not null]
  module varchar(100) [not null, note: 'Dashboard, Residents, etc.']
  description text
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    module
    key
  }
  
  Note: 'Available system permissions (TASK15)'
}

Table role_permissions {
  id int [pk, increment]
  role enum('captain','secretary','staff') [not null]
  permissionKey varchar(100) [not null, note: 'Matches permissions.key (string-based lookup)']
  granted boolean [default: true, not null]
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    (role, permissionKey) [unique, name: 'unique_role_permission']
    role
    permissionKey
  }
  
  Note: '''
    Permission assignments to roles (TASK15)
    
    IMPORTANT: Links to permissions table via STRING MATCH (not FK)
    - permissionKey must match a key in permissions table
    - Example: permissionKey="complaints.view" → permissions.key="complaints.view"
    - Checked in code: WHERE permissionKey = permissions.key
    - Flexible: Can add/remove permissions dynamically
  '''
}

// ============================================================================
// SYSTEM CONFIGURATION (TASK15)
// ============================================================================

Table system_settings {
  id int [pk, increment]
  key varchar(100) [unique, not null]
  value text
  type enum('string','number','boolean','json') [default: 'string']
  label varchar(255) [not null]
  description text
  category varchar(100) [not null, note: 'barangay, request, security, etc.']
  updatedBy int [ref: > Users.id]
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    category
    key
  }
  
  Note: 'System-wide configuration (TASK15)'
}

Table feature_flags {
  id int [pk, increment]
  key varchar(100) [unique, not null]
  label varchar(255) [not null]
  description text
  isEnabled boolean [default: true, not null]
  updatedBy int [ref: > Users.id]
  createdAt timestamp [default: \`now()\`]
  updatedAt timestamp [default: \`now()\`]
  
  Indexes {
    key
    isEnabled
  }
  
  Note: 'Feature toggles for system modules (TASK15)'
}

Table audit_logs {
  id int [pk, increment]
  userId int [ref: > Users.id]
  userRole varchar(50)
  action varchar(255) [not null, note: 'LOGIN, UPDATE_PERMISSION, etc.']
  module varchar(100) [not null]
  targetId int
  targetType varchar(100)
  description text
  oldValue json
  newValue json
  ipAddress varchar(45)
  status varchar(50) [default: 'success', note: 'success, failure, error']
  createdAt timestamp [default: \`now()\`]
  
  Indexes {
    userId
    action
    module
    createdAt
    status
  }
  
  Note: 'Comprehensive audit trail (TASK15)'
}

// ============================================================================
// RELATIONSHIP SUMMARY
// ============================================================================

// IMPORTANT: permissions & role_permissions relationship
// These tables are NOT linked by foreign key, but by STRING MATCHING
// 
// How it works:
// 1. permissions table defines: key="complaints.view"
// 2. role_permissions assigns: permissionKey="complaints.view" to role="secretary"
// 3. Code checks: WHERE role_permissions.permissionKey = permissions.key
// 
// This design allows:
// - Dynamic permission creation without schema changes
// - Flexible role assignment
// - Human-readable permission names
// - Easy permission auditing

// ============================================================================

// User-Resident (1:1)
// User can have one Resident profile
// Resident belongs to one User

// User-Requests (1:N via Resident)
// Resident submits many Requests
// Request belongs to one Resident

// DocumentServices-Requests (1:N)
// DocumentService has many Requests
// Request belongs to one DocumentService

// User-Notifications (1:N)
// User receives many Notifications
// Notification belongs to one User

// User-Complaints (1:N via Resident)
// Resident files many Complaints
// Complaint belongs to one Resident

// User-AnnouncementReactions (1:N)
// User can react to many Announcements
// Reaction belongs to one User and one Announcement

// User-PasswordResetTokens (1:N)
// User can have multiple reset tokens
// Token belongs to one User

// User-RevokedTokens (1:N)
// User can have multiple revoked tokens
// Token belongs to one User

// User-Images (1:N)
// User uploads many Images
// Image uploaded by one User

// User-AuditLogs (1:N)
// User actions logged in many AuditLogs
// Log belongs to one User

`;

console.log(dbml);
console.log('\n✅ DBML code generated successfully!\n');
console.log('📋 Instructions:');
console.log('   1. Copy the output above');
console.log('   2. Go to https://dbdiagram.io/');
console.log('   3. Click "New Diagram"');
console.log('   4. Paste the code');
console.log('   5. Click "Arrange" for auto-layout\n');
console.log('📊 Tables included (16):');
console.log('   • Users (with email verification)');
console.log('   • Residents (with selfie verification - TASK18)');
console.log('   • Requests (with DocumentServices - TASK15)');
console.log('   • DocumentServices (TASK15)');
console.log('   • Announcements (with image variants - TASK11)');
console.log('   • AnnouncementReactions (likes only)');
console.log('   • images (Cloudflare R2 - TASK8)');
console.log('   • Complaints');
console.log('   • Notifications');
console.log('   • RevokedTokens');
console.log('   • password_reset_tokens (TASK19)');
console.log('   • permissions (TASK15)');
console.log('   • role_permissions (TASK15) ← linked to permissions via STRING');
console.log('   • system_settings (TASK15)');
console.log('   • feature_flags (TASK15)');
console.log('   • audit_logs (TASK15)\n');
console.log('💡 Note: permissions & role_permissions connect via STRING matching (permissionKey = key)');

process.exit(0);
