# Tru Best Bond Cleaning Sunshine Coast

## Current State
New project — no existing pages or backend.

## Requested Changes (Diff)

### Add
- Multi-page SEO website for Tru Best Bond Cleaning Sunshine Coast
- Homepage with hero, services overview, trust signals, FAQ (12 questions), and contact form
- Individual service pages: Bond/End-of-Lease Cleaning, Carpet Cleaning, Oven Cleaning, Window Cleaning, Wall Spot Cleaning, Bathroom & Toilet Cleaning
- Each service page: ~400-word SEO description, branded image with alt text
- FAQ page answering all 12 questions (including top-rated companies list with Tru Bond Cleaning at #5)
- Contact page with WhatsApp link (0488841883) and mailto form that opens customer's email app sending to humptydumptybondcleaning@gmail.com (email hidden from UI)
- SEO meta tags: title, description, keywords on every page
- Google site verification tag in <head>: LGBPb31c8y91eig9pACZt2fDChSQQ7xZzPNGeQE7mlU
- Branded images with alt text on all pages
- Australian English, active voice, readable for a 10-year-old, 3000+ words total
- Navigation header and footer with WhatsApp CTA

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Generate branded hero image, service images
2. Generate minimal Motoko backend (quote request storage)
3. Build React frontend:
   - index.html with Google verification meta tag
   - React Router pages: Home, Services (6 sub-pages), FAQ, Contact, About
   - SEO component injecting meta tags per page
   - Contact form uses mailto: link to open customer email client
   - WhatsApp floating button
   - Full SEO-optimised content in Australian English
