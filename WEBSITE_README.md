# ChocoWrap - Custom Chocolate Wrappers & Packaging Website

## 🌐 Live Website

[Visit ChocoWrap](https://chocowrap.netlify.app/)

A fully professional, modern, and conversion-focused business website for a chocolate wrapper and packaging company based in India.

## 🎨 Design Features

### Color Palette
- **Primary**: Chocolate brown (#78350f)
- **Secondary**: Cream tones (#amber-50, #amber-100)
- **Accent**: Gold (#amber-600)
- **White background** for clean, professional look

### Typography
- Modern sans-serif fonts (Geist Sans, Geist Mono)
- Professional, clean typography
- Excellent readability

## 📱 Sections Included

### 1. **Hero Section**
- Strong headline: "Custom Chocolate Wrappers & Packaging Solutions"
- Compelling subheading about bulk supply and fast delivery
- Two prominent CTA buttons: "Get Free Sample Design" and "WhatsApp Now"
- Key highlights: Bulk Orders | Custom Design | Premium Quality | Pan-India Delivery
- Professional chocolate wrapper visual

### 2. **Trust Badges Section**
- Premium Quality (ISO certified printing)
- On-Time Delivery (Reliable logistics)
- Custom Design (Free sample designs)
- Trusted by 500+ Happy customers

### 3. **Products/Services Section**
Five product categories with detailed information:
- **Chocolate Wrappers**: Standard paper wrappers, MOQ 1000 pcs
- **Foil Wrappers**: Premium gold & silver foil, MOQ 500 pcs
- **Laminated Wrappers**: Durable with premium finish, MOQ 1000 pcs
- **Eco-Friendly Wrappers**: Sustainable biodegradable materials, MOQ 1000 pcs
- **Custom Event Wrappers**: Birthday, wedding, festival designs, MOQ 500 pcs

Each product includes:
- Available features
- Minimum Order Quantity (MOQ)
- Use cases
- Direct "Get Quote" button with WhatsApp integration

### 4. **Design Services Section**
- Free sample design process explanation
- Custom branding (logo, flavor, weight, ingredients)
- Professional designer assurance
- Revisions and approval workflow
- Request Free Sample Design CTA

### 5. **How It Works Section**
5-step process with visual icons:
1. Requirement Discussion
2. Free Sample Design
3. Client Approval
4. Printing & Quality Check
5. Delivery

### 6. **Pricing & MOQ Section**
Three pricing tiers:
- **Starter**: ₹0.50/piece, MOQ 1000 pcs (Small businesses)
- **Professional**: ₹0.35/piece, MOQ 5000 pcs (Most Popular)
- **Enterprise**: ₹0.25/piece, MOQ 10000+ pcs (Large manufacturers)

Each tier includes:
- Price per piece
- MOQ details
- Feature list
- Bulk order discounts
- "Get Quote" WhatsApp button

Clear note about exact pricing via WhatsApp or call.

### 7. **Gallery/Portfolio Section**
- Professional chocolate wrapper mockups
- Finished printed wrapper samples
- Before and after design visuals
- Hover effects for interactivity

### 8. **Contact Section**
Comprehensive contact information:
- Phone number with click-to-call
- WhatsApp click-to-chat button
- Email address
- Location: Mumbai, India
- Professional inquiry form with fields:
  - Full Name
  - Email
  - Phone Number
  - Company Name
  - Message

### 9. **Navigation & Footer**
**Sticky Navigation Header**:
- Responsive mobile menu
- Smooth scroll to all sections
- WhatsApp button
- Logo with brand name

**Professional Footer**:
- Company information
- Quick links
- Products list
- Contact details
- Social media integration ready
- Copyright information

## ✨ Extra Features

### Floating WhatsApp Button
- Fixed position (bottom-right)
- Green WhatsApp icon
- Direct chat integration
- Always visible on all pages

### Trust Elements
- Quality badges throughout
- Customer testimonials ready
- Professional certifications mentioned
- Clear communication about reliability

### SEO Optimization
- Comprehensive metadata
- Relevant keywords
- Open Graph tags for social sharing
- Twitter Card integration
- Canonical URL
- Geo-targeting (India)
- Semantic HTML structure
- Google Business integration ready

### Responsive Design
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Touch-friendly (44px minimum touch targets)
- Optimized for all devices
- Smooth animations using Framer Motion

### Accessibility
- Semantic HTML elements
- ARIA labels
- Keyboard navigation
- Screen reader support
- Proper alt texts
- Color contrast compliance

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with custom amber color palette
- **UI Components**: shadcn/ui (complete component set)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React useState

## 📦 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx            # Main single-page website
│   └── globals.css         # Global styles with Tailwind
├── components/
│   └── ui/                 # shadcn/ui components
└── lib/
    ├── db.ts               # Database utilities (if needed)
    └── utils.ts            # Utility functions
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ or Bun
- Project is already initialized with Next.js 15

### Development
The development server is already running automatically on port 3000.

```bash
# Install dependencies (if needed)
bun install

# Development server (already running)
bun run dev

# Lint code
bun run lint
```

### Build
```bash
bun run build
```

## 🖼️ Generated Images

Professional chocolate wrapper images generated using AI:
- `/chocolate-wrapper-hero.png` - Hero banner (1440x720)
- `/chocolate-wrapper-products.png` - Products showcase (1344x768)
- `/chocolate-wrapper-events.png` - Event wrappers (1024x1024)
- `/chocolate-design-process.png` - Design process (1344x768)
- `/chocolate-gallery-1.png` - Gallery showcase (1024x1024)
- `/chocolate-delivery.png` - Delivery logistics (1344x768)

## 📞 Contact Configuration

Default contact details (can be customized):
- **Phone**: +91 98765 43210
- **WhatsApp**: +91 98765 43210
- **Email**: info@chocowrap.in
- **Location**: Mumbai, India
- **Website**: https://chocowrap.in

## 🔧 Customization Guide

### Change WhatsApp Number
Update in `src/app/page.tsx`:
```typescript
const whatsappNumber = '919876543210'
```

### Update Contact Information
Modify contact details in:
- `src/app/page.tsx` (Contact section)
- `src/app/layout.tsx` (Metadata)

### Change Colors
The website uses Tailwind's amber color palette. To change:
- Primary: `bg-amber-600`, `text-amber-600`
- Secondary: `bg-amber-900`, `text-amber-900`
- Light: `bg-amber-50`, `bg-amber-100`

### Add New Products
Edit the Products section in `src/app/page.tsx` by adding new Card components.

### Update Pricing
Modify pricing tiers in the Pricing section:
- Update price values
- Change MOQ requirements
- Adjust feature lists

## 🎯 Target Audience

- Chocolate manufacturers
- Home-made chocolate brands
- Bakeries
- Gift shops
- Event-based chocolate sellers
- Startups in chocolate business

## 📊 Business Goals

✓ Generate leads through inquiry form
✓ Drive WhatsApp conversations
✓ Showcase product portfolio
✓ Build trust and credibility
✓ Convert visitors to customers
✓ Provide clear pricing information
✓ Enable easy communication channels

## 🌐 Deployment Ready

The website is ready for deployment with:
- SEO-optimized metadata
- Responsive design
- Fast loading (image optimization)
- Professional appearance
- Contact form backend (ready for API integration)
- Social media integration ready

## 📝 Backend Integration (Optional)

Currently, the contact form shows an alert. To integrate with backend:

1. Create API route: `src/app/api/contact/route.ts`
2. Implement form submission handler
3. Send emails or save to database
4. Use Prisma for database operations

Example API structure:
```typescript
// src/app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const body = await request.json()
  // Process form submission
  // Send email or save to database
  return NextResponse.json({ success: true })
}
```

## 🔐 Security & Performance

- ✅ ESLint configured and passing
- ✅ TypeScript strict mode
- ✅ Next.js 15 best practices
- ✅ Optimized images
- ✅ Smooth animations with Framer Motion
- ✅ Mobile-first responsive design

## 📈 Analytics & Marketing Ready

- Google Analytics ready (add tracking script)
- Facebook Pixel ready
- Google Ads conversion tracking ready
- Social media sharing optimized
- WhatsApp Business integration

## 🎉 Website Status

✅ **Complete and Production Ready**

All features implemented:
- ✅ Hero section with CTAs
- ✅ Products/Services showcase
- ✅ Design services explanation
- ✅ How it works process
- ✅ Pricing & MOQ details
- ✅ Gallery/Portfolio
- ✅ Contact form
- ✅ Floating WhatsApp button
- ✅ Professional footer
- ✅ SEO optimization
- ✅ Responsive design
- ✅ Mobile navigation
- ✅ Professional images
- ✅ Trust badges
- ✅ Code quality verified

---

**Built with ❤️ using Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui**
