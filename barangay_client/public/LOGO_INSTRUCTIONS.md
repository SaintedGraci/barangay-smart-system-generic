# 🎨 Logo Replacement Instructions

To customize the system with your barangay's logo:

## 1. Prepare Your Logo

### Recommended Specifications:
- **Format:** PNG with transparent background
- **Size:** 512x512 pixels (minimum)
- **File Size:** Under 100KB
- **Aspect Ratio:** Square (1:1) preferred
- **Background:** Transparent PNG recommended

### Design Tips:
- Use high-resolution source file
- Keep design simple and recognizable
- Ensure logo works in both light and dark backgrounds
- Test visibility at small sizes (favicon)

## 2. Replace the Logo File

Replace the file at:
```
barangay_client/public/bakilidlogo.png
```

With your barangay's logo, keeping the same filename.

**OR** if you want to use a different filename:

1. Rename your logo file to: `bakilidlogo.png`
2. Place it in: `barangay_client/public/`

## 3. Optional: Update References (if using different filename)

If you want to use a different filename (e.g., `your-barangay-logo.png`):

1. Search for `bakilidlogo.png` in the project
2. Replace all occurrences with your new filename

Files that import the logo:
- `src/pages/landingpage.jsx`
- `src/pages/loginpage.jsx`
- `src/pages/adminlogin.jsx`
- `src/pages/registerpage.jsx`
- `src/pages/ForgotAccountPage.jsx`
- `src/pages/ResetPasswordPage.jsx`
- `src/pages/termsofservice.jsx`
- `src/pages/privacypolicy.jsx`
- And other pages that display the logo

## 4. Favicon

Also update the favicon at:
```
barangay_client/public/favicon.svg
```

Or generate a new favicon from your logo using online tools:
- [Favicon.io](https://favicon.io/)
- [RealFaviconGenerator](https://realfavicongenerator.net/)

## 5. Verify the Changes

1. Clear browser cache
2. Restart the development server:
   ```bash
   npm run dev
   ```
3. Check all pages to ensure logo displays correctly
4. Test on mobile devices

## 6. Meta Images (Optional)

For social media sharing, update Open Graph images:
```
barangay_client/public/og-image.png
```

Recommended size: 1200x630 pixels

---

## Example Logo Sources

If you need to create a new logo:
- **Canva** - [canva.com](https://www.canva.com/)
- **Figma** - [figma.com](https://www.figma.com/)
- **Adobe Express** - [adobe.com/express](https://www.adobe.com/express/)

## Need Help?

Check the main [README.md](../../../README.md) for more customization options.
