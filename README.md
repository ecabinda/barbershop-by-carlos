# Barbershop – By Carlos (Luxembourg)
**Premium Luxury Website & Interactive WhatsApp Booking System**

🌐 **Live Website**: [https://ecabinda.github.io/barbershop-by-carlos/](https://ecabinda.github.io/barbershop-by-carlos/)

Exclusive production-ready website for **Barbershop By Carlos**, located at **14 Rue des Bains, 1212 Ville-Haute, Luxembourg**.

---

## 🌟 Key Features

1. **Editorial Luxury Visual Identity**:
   - Palette: Obsidian Black (`#0D0D0D`), Charcoal (`#242424`), Antique Gold (`#B89B72`), and Ivory (`#F5F2EB`).
   - Typography: **Cormorant Garamond** (Headings) and **Manrope** (Body).
   - Bespoke layout inspired by international high-end male grooming and luxury salons.
   - Genuine barbershop photography from the studio.

2. **Full 5-Language Internationalization (i18n)**:
   - English (Default)
   - Français
   - Deutsch
   - Português
   - Lëtzebuergesch
   - Preserves visitor language choice in `localStorage`.

3. **Step-by-Step WhatsApp Booking System**:
   - Step 1: Service selection (pre-populates when clicking any service).
   - Step 2: Date selection (prevents past dates, Europe/Luxembourg timezone).
   - Step 3: Preferred time slot selection.
   - Step 4: Client information (Name, Phone, Notes).
   - Step 5: Summary with disclaimer notice.
   - Step 6: Direct formatted WhatsApp message generated dynamically in the visitor's selected language, opening `https://wa.me/352621824048`.
   - Floating WhatsApp CTA present across all views.

4. **Salonkee Integration**:
   - Centralized in `src/config/business.config.ts`.
   - Gracefully toggled until Carlos confirms the exact salon booking URL.

5. **Customer Reviews**:
   - Features the authentic 5.0 Google rating across 12 reviews.
   - Exact client reviews included (Fedor De Toffol, Matheus Rodrigues, Robin Schödler).
   - Interactive carousel + direct link to Google Maps reviews.

6. **Local SEO & Accessibility**:
   - LocalBusiness Schema JSON-LD, OpenGraph, Canonical URLs, and Hreflang.
   - Semantic HTML5, ARIA labels, keyboard navigation, and responsive scaling from 320px to 4K displays.

---

## 📁 Project Structure

```text
├── public/
│   ├── images/barbershop/   # Authentic salon images
│   ├── robots.txt           # Search crawler rules
│   └── sitemap.xml          # Multilingual sitemap
├── src/
│   ├── components/          # Reusable components (Navbar, BookingModal, FloatingWhatsApp, PrivacyModal)
│   ├── config/              # Centralized business.config.ts (Single source of truth)
│   ├── context/             # BookingContext state management
│   ├── hooks/               # useTranslation hook and language state
│   ├── locales/             # Complete translations (en, fr, de, pt, lb)
│   ├── sections/            # Editorial page sections (Hero, Services, About, Gallery, Reviews, Contact, FAQ, Footer)
│   ├── styles/              # Tailwind CSS directives, typography and luxury tokens
│   ├── App.tsx              # Main application shell
│   └── main.tsx             # React DOM root entry
├── index.html               # Main HTML entry with Google fonts and Schema.org JSON-LD
├── package.json             # Scripts and dependencies
├── tailwind.config.js       # Luxury theme tokens and typography
└── vite.config.ts           # Vite configuration
```

---

## 🛠️ How to Edit Business Information

All commercial details are centralized in a single file:
👉 `src/config/business.config.ts`

You can edit:
- **Phone & WhatsApp**: `contact.phone`, `contact.whatsappNumber`
- **Salonkee Booking URL**: `salonkee.url`, `salonkee.enabled`
- **Opening Hours**: `openingHours`
- **Services Catalog & Pricing**: `services` array
- **Gallery Photos**: `gallery` array
- **Social Media Links**: `socialMedia` object

---

## 🚀 Quickstart & Development

### 1. Install dependencies:
```bash
npm install
```

### 2. Start local development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### 3. Production Build:
```bash
npm run build
```
Creates an optimized, production-ready static bundle in the `dist/` directory.

### 4. Preview Production Build:
```bash
npm run preview
```

---

## 🌐 Deployment Instructions

### Hostinger (Static / VPS / Cloud)
1. Run `npm run build`.
2. Upload the contents of the `dist/` folder to `public_html` via FTP or the Hostinger File Manager.
3. Done! The website runs 100% statically without server dependencies.

### Vercel / Netlify
1. Connect your Git repository.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy!

---

© Barbershop By Carlos · 14 Rue des Bains, 1212 Ville-Haute, Luxembourg.
