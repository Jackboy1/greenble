# Greenbles Smart Farm - Modern Website

A stunning, modern website for Greenbles Smart Farm (Nigeria) featuring cutting-edge animations, 3D graphics, and a comprehensive service showcase. Built as a frontend-only application with premium UI/UX design standards for 2026.

## ✨ Features

### 🎨 Design & UI
- **Modern 2026 Aesthetic** - Clean, professional design that impresses investors and business owners
- **Green Agriculture Theme** - Beautiful green color palette with earth tones and soft gradients
- **Glassmorphism Effects** - Modern translucent elements with backdrop blur
- **Premium Icon Set** - Lucide React icons throughout
- **Fully Responsive** - Optimized for all devices from mobile to desktop
- **Smooth Animations** - GSAP scroll-triggered animations and Framer Motion transitions

### 🚀 Technologies

- **React 19** - Latest React features
- **Vite** - Lightning-fast build tool
- **Three.js + React Three Fiber** - 3D animated sphere with floating particles in hero
- **GSAP** - Professional scroll animations
- **Framer Motion** - Smooth UI transitions and interactions
- **Tailwind CSS** - Modern utility-first styling
- **React Router** - Client-side routing for service detail pages
- **Lucide React** - Beautiful icon library

### 📱 Components & Pages

#### Main Components
- **Navbar** - Sticky navigation with glassmorphism and smooth scroll
- **Hero** - 3D animated hero with Three.js sphere and floating particles
- **Image Slider** - Auto-playing carousel showcasing Nigerian agriculture
- **About Section** - Company story with animated statistics
- **Services Grid** - 8 clickable service cards linking to detail pages
- **Partners Gallery** - Partner logos and work gallery with images
- **Contact Form** - Interactive form with animated thank you message
- **Footer** - Comprehensive footer with social links and navigation

#### Service Detail Pages
Each service has a dedicated page with:
- Full-screen hero image
- Comprehensive overview
- Key features grid
- Benefits list
- Export commodities (where applicable)
- Contact sidebar with CTA buttons

### 🌾 Services Offered

1. **Agri-eCommerce** - Online marketplace for agricultural products
2. **Agropreneurship Training** - Comprehensive training programs and bootcamps
3. **Agri-CrowdFarming** - Investment platform connecting investors with farms
4. **Agri-Marketing** - Branding, packaging, and market access services
5. **Agri-Consultancy** - Expert advisory and farm setup services
6. **Agri-Tourism** - Farm tours and educational experiences
7. **Agri-Trading & Export** - FOB/CIF trading for Nigerian commodities
8. **Sourcing & Distribution** - Ethical supply chain solutions

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run development server:**
```bash
npm run dev
```

3. **Open in browser:**
Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
greenbles/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Hero.jsx            # 3D hero section
│   │   ├── ImageSlider.jsx     # Image carousel
│   │   ├── About.jsx           # About section
│   │   ├── Services.jsx        # Services grid
│   │   ├── PartnersGallery.jsx # Partners & gallery
│   │   ├── Contact.jsx         # Contact form
│   │   └── Footer.jsx          # Footer
│   ├── pages/
│   │   ├── HomePage.jsx        # Main landing page
│   │   └── ServiceDetail.jsx   # Service detail pages
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx               # Entry point
│   └── styles.css             # Global styles
├── public/                     # Static assets
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── package.json               # Dependencies

```

## 🎯 Key Highlights

### Statistics
- 300+ Smallholder Farmers
- 400+ Youths Trained
- 9+ Years Experience
- 15+ Export Commodities

### Contact Information
- **Email:** info@greenbles.ng
- **Phone:** +234 802 847 6570 / +234 808 013 2531
- **Address:** 22b Moshood Street, Jimoh Balogun Street, Off CMD Road, Ikosi Ketu, Lagos, Nigeria

### Social Media
- Facebook: https://web.facebook.com/Greenbles
- Instagram: https://www.instagram.com/greenbles_agtech
- YouTube: https://www.youtube.com/channel/UC6zYFhFBatoysV1b4Y3cTAA
- WhatsApp: +234 808 013 2531

## 🎨 Customization

### Colors
The color scheme is defined in `tailwind.config.js`:
- Primary Green: #16a34a
- Light Green: #22c55e
- Dark Green: #15803d

### Images
Replace images in:
- `ImageSlider.jsx` - Update the `images` array
- `PartnersGallery.jsx` - Update partner logos and gallery images
- `ServiceDetail.jsx` - Update service hero images

### Content
Update text content in respective component files:
- Services: `src/components/Services.jsx`
- About: `src/components/About.jsx`
- Contact: `src/components/Contact.jsx`

## 📝 Notes

- **No Backend** - This is a frontend-only application. The contact form shows a client-side thank you message
- **3D Performance** - Three.js animations are optimized for performance
- **Image Optimization** - Consider using a CDN for production images
- **SEO** - Add meta tags and descriptions in `index.html` for production

## 🔧 Technologies Used

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.4 | UI Framework |
| Vite | 6.0.7 | Build Tool |
| Three.js | 0.174.0 | 3D Graphics |
| React Three Fiber | 9.5.0 | React renderer for Three.js |
| React Three Drei | 10.7.7 | Three.js helpers |
| GSAP | 3.14.2 | Animation Library |
| Framer Motion | 11.15.0 | UI Animations |
| React Router | Latest | Client-side Routing |
| Tailwind CSS | 3.4.17 | Styling |
| Lucide React | 0.469.0 | Icons |

## 🌟 Features in Detail

### 3D Hero Animation
- Animated distorting sphere representing agricultural innovation
- 100 floating particles creating depth
- Auto-rotating camera for dynamic view
- Optimized for performance with React Three Fiber

### Image Slider
- Auto-playing carousel with 5 seconds interval
- Manual navigation with arrows
- Dot indicators for slide position
- Smooth transitions between slides
- Responsive design for all screen sizes

### Service Cards
- Clickable cards navigating to detail pages
- Hover animations with elevation effect
- Icon with gradient background
- Feature list with dot indicators
- "Learn More" call-to-action on hover

### Contact Form
- Validated input fields
- Animated submission success message
- Auto-reset after 5 seconds
- Responsive layout
- Sidebar with contact information

## 📄 License

Copyright © 2026 Greenbles Smart Farm. All rights reserved.

## 🤝 Support

For questions or support, contact:
- Email: info@greenbles.ng
- Phone: +234 802 847 6570

---

Built with ❤️ for modern agriculture in Nigeria.
