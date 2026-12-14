/**
 * Barangay Configuration
 * 
 * Centralized configuration for barangay-specific information.
 * All values are pulled from environment variables to make the system
 * easily customizable for any barangay.
 */

export const barangayConfig = {
  // Barangay Identity
  name: process.env.BARANGAY_NAME || 'Your Barangay Name',
  municipality: process.env.MUNICIPALITY || 'Your Municipality/City',
  province: process.env.PROVINCE || 'Your Province',
  
  // Contact Information
  email: process.env.BARANGAY_EMAIL || 'contact@yourbarangay.gov.ph',
  contactNumber: process.env.BARANGAY_CONTACT || '(XXX) XXX-XXXX',
  officeAddress: process.env.OFFICE_ADDRESS || 'Your Barangay Address',
  officeHours: process.env.OFFICE_HOURS || 'Monday - Friday, 8:00 AM - 5:00 PM',
  
  // Email Configuration
  emailFrom: process.env.EMAIL_FROM || process.env.BARANGAY_EMAIL || 'noreply@yourbarangay.gov.ph',
  emailFromName: process.env.EMAIL_FROM_NAME || process.env.BARANGAY_NAME || 'Barangay System',
  
  // System Name
  systemName: `${process.env.BARANGAY_NAME || 'Barangay'} Smart System`,
  
  // Full Address (for documents and emails)
  fullAddress: `${process.env.BARANGAY_NAME || 'Your Barangay'}, ${process.env.MUNICIPALITY || 'Your City'}, ${process.env.PROVINCE || 'Your Province'}`,
  
  // Location for weather (if needed)
  weatherLocation: process.env.WEATHER_LOCATION || `${process.env.MUNICIPALITY || 'Manila'},PH`,
};

export default barangayConfig;
