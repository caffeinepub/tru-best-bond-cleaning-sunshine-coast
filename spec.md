# Tru Best Bond Cleaning Sunshine Coast

## Current State
The site has a Home page, 6 service pages, About, FAQ, Contact pages, plus Navbar, Footer, SEO component, WhatsApp float. No suburb-specific pages exist yet.

## Requested Changes (Diff)

### Add
- 12 suburb pages under `/suburbs/<slug>` for: Noosa Heads, Maroochydore, Caloundra, Mooloolaba, Kawana Waters, Buderim, Nambour, Coolum Beach, Sippy Downs, Palmview, Peregian Beach, Twin Waters
- Each page: SEO component with unique title/description/keywords, hero image with descriptive alt text, ~400 words of semantically optimised content in simple Australian English
- Each page: H1 with suburb name, intro paragraph, why-us section, local info, CTA
- A "Suburbs We Serve" section on Home page with links to each suburb page

### Modify
- App.tsx: register 12 new suburb routes
- Home.tsx: add suburbs section with links to all 12 suburb pages

### Remove
- Nothing removed

## Implementation Plan
1. Generate 2 suburb-themed images to share across pages
2. Create a shared SuburbPage component to reduce repetition
3. Create 12 suburb data entries (title, slug, description, content)
4. Register all routes in App.tsx
5. Add suburbs grid section to Home.tsx with internal links
