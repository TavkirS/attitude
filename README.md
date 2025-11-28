# Attitude Academy - Modern-Retro Coaching Website

A fast-loading, fully responsive, modern-retro single-page website for Attitude Academy, Wardha's premier coaching institute.

## 🎨 Design Features

- **Color Palette**: #FEF9E1 (Cream), #E98C00 (Orange), #564105 (Brown)
- **Modern-Retro Aesthetic**: Soft grain textures, rounded cards, smooth animations
- **Mobile-First Design**: Fully responsive across all devices
- **Performance Optimized**: Fast loading with lazy loading and optimized assets

## 🚀 Features

### Core Functionality
- ✅ Lightweight animated CSS preloader
- ✅ Sticky navigation with smooth scrolling
- ✅ Hero section with compelling CTAs (Call & WhatsApp)
- ✅ About section with director profiles
- ✅ Courses section with detailed offerings
- ✅ Next-Level highlights with animated shapes
- ✅ Why Choose Us feature grid
- ✅ Animated reviews carousel with ratings
- ✅ Comprehensive FAQ accordion
- ✅ Contact form with WhatsApp integration
- ✅ SEO optimized with JSON-LD schema

### Technical Features
- ✅ Bootstrap 5 framework
- ✅ AOS-like scroll animations
- ✅ Form validation with error handling
- ✅ WhatsApp integration for enquiries
- ✅ Lazy loading for images
- ✅ Accessibility compliant
- ✅ Cross-browser compatible

## 📁 File Structure

```
attitude-academy/
├── index.html                 # Main HTML file
├── css/
│   └── style.css             # Main stylesheet
├── js/
│   └── script.js             # JavaScript functionality
├── images/                   # Image assets
│   ├── logo-placeholder.svg
│   ├── about-placeholder.svg
│   ├── director-atul-placeholder.svg
│   ├── director-vipul-placeholder.svg
│   ├── hero-placeholder.svg
│   ├── student1-placeholder.svg
│   ├── student2-placeholder.svg
│   ├── student3-placeholder.svg
│   ├── student4-placeholder.svg
│   └── favicon.ico
└── README.md
```

## 🛠️ Customization Guide

### 1. Replace Logo
Replace `images/logo-placeholder.svg` with your actual academy logo:
```html
<!-- In index.html, find and replace: -->
<img src="images/logo-placeholder.svg" alt="Attitude Academy Logo" class="logo-img">
```

### 2. Update About Section Image
Replace `images/about-placeholder.svg` with your academy photo:
```html
<!-- In index.html, find and replace: -->
<img src="images/about-placeholder.svg" alt="About Attitude Academy" class="img-fluid rounded">
```

### 3. Update Director Images
Replace director placeholder images:
```html
<!-- For Mr. Atul Pandey: -->
<img src="images/director-atul-placeholder.svg" alt="Mr. Atul Pandey" class="rounded-circle">

<!-- For Mr. Vipul Pandey: -->
<img src="images/director-vipul-placeholder.svg" alt="Mr. Vipul Pandey" class="rounded-circle">
```

### 4. Update Contact Information
Modify contact details in `index.html`:
```html
<!-- Phone number (appears in multiple places): -->
+91-8208254150

<!-- Address: -->
Bhagat Singh Chowk, Ramnagar, Wardha 442001

<!-- Email: -->
info@attitudeacademy.in
```

### 5. Customize Content
Update text content in `index.html`:
- Hero section tagline and description
- About section content
- Director biographies
- Course descriptions and features
- FAQ answers
- Footer information

### 6. Update SEO Information
Modify meta tags in `index.html`:
```html
<!-- Update title, description, keywords -->
<title>Attitude Academy - The Best Academy in Wardha | Coaching Classes</title>
<meta name="description" content="Your updated description here">

<!-- Update JSON-LD schema -->
<script type="application/ld+json">
{
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Attitude Academy",
    // ... update all schema information
}
</script>
```

## 🎯 Performance Features

- **Fast Loading**: Optimized CSS and JavaScript
- **Lazy Loading**: Images load as needed
- **Compressed Assets**: SVG graphics for crisp display
- **Minimal Dependencies**: Only Bootstrap 5 CDN
- **SEO Optimized**: Meta tags, schema markup, semantic HTML

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px
- **Small Mobile**: < 576px

## 🔧 Development Setup

### Local Testing
```bash
# Start local server
python -m http.server 8000

# Or using Node.js
npx serve .

# Visit http://localhost:8000
```

### Browser Testing
Test across different browsers:
- Chrome/Chromium
- Firefox
- Safari
- Edge

### Mobile Testing
- Chrome DevTools device simulation
- Real device testing
- BrowserStack for cross-device testing

## 🎨 Color Customization

Modify the color palette in `css/style.css`:

```css
:root {
    --primary-bg: #FEF9E1;      /* Background cream */
    --primary-orange: #E98C00;  /* Accent orange */
    --primary-brown: #564105;   /* Text brown */
    --white: #FFFFFF;
    --light-gray: #F8F9FA;
    --medium-gray: #6C757D;
    --dark-gray: #343A40;
}
```

## 📊 Conversion Optimization

### CTA Buttons
- Prominent placement in hero section
- WhatsApp integration for instant contact
- Phone call buttons for immediate action
- Multiple touchpoints throughout the page

### Form Design
- Minimal required fields
- Progressive enhancement
- Clear validation messages
- WhatsApp redirect for seamless communication

## 🔒 Security Features

- No external dependencies except Bootstrap CDN
- Form validation prevents malicious input
- WhatsApp integration uses secure URLs
- No database connections required

## 🌐 SEO Optimization

### On-Page SEO
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for all images
- Meta descriptions and titles
- Open Graph tags for social sharing

### Technical SEO
- Fast loading times
- Mobile-friendly design
- JSON-LD structured data
- Clean URL structure

## 📞 Support

For customization assistance or questions:
- Contact: Attitude Academy
- Phone: +91-8208254150
- Email: info@attitudeacademy.in

## 📝 License

This website template is created for Attitude Academy. All rights reserved.

---

**Built with ❤️ for Attitude Academy, Wardha**
