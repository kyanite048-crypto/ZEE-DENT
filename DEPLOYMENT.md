# Zee Dent Dental Clinic - Deployment Guide

## Overview
This is a fully rebranded and responsive Next.js website for Zee Dent Dental Clinic in Addis Ababa, Ethiopia. The website is production-ready and optimized for Vercel deployment.

## GitHub Repository
**Repository**: https://github.com/kyanite048-crypto/ZEE-DENT

## Deployment Instructions

### Option 1: Deploy with Vercel (Recommended)

1. **Connect your GitHub account to Vercel**
   - Go to https://vercel.com
   - Sign in or create an account
   - Connect your GitHub account

2. **Import the Project**
   - Click "New Project" or "Add New..."
   - Select the repository: `ZEE-DENT`
   - Vercel will auto-detect Next.js configuration

3. **Configure Environment (if needed)**
   - No environment variables required for this project
   - Framework preset: Next.js (auto-selected)
   - Build command: `npm run build` (default)
   - Output directory: `.next` (default)

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete (~2-3 minutes)
   - Your site will be live at `https://<your-vercel-url>.vercel.app`

5. **Configure Custom Domain (Optional)**
   - Go to your Vercel project settings
   - Add your custom domain (e.g., zeedent.com)
   - Update your domain DNS settings as instructed

### Option 2: Deploy with Netlify

1. Connect GitHub to Netlify: https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Select `ZEE-DENT` repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Deploy

### Option 3: Deploy with Other Platforms

This Next.js project can be deployed to any platform that supports Node.js:
- AWS Amplify
- DigitalOcean App Platform
- Google Cloud Run
- Azure App Service
- Heroku
- Railway

Follow the platform's Next.js deployment guide with:
- Build: `npm run build`
- Start: `npm start`

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser at http://localhost:3000
```

## Build & Testing

```bash
# Build for production
npm run build

# Run production build locally
npm start

# Run linter
npm run lint

# Format code (optional)
npx prettier --write .
```

## Project Structure

```
├── src/
│   └── app/
│       ├── page.tsx              # Home page
│       ├── about/page.tsx        # About page
│       ├── services/page.tsx     # Services page
│       ├── contact/page.tsx      # Contact page
│       ├── appointment/page.tsx  # Appointment booking
│       ├── components/
│       │   ├── Navbar.tsx        # Navigation (responsive mobile menu)
│       │   └── Footer.tsx        # Footer with contact info
│       ├── layout.tsx            # Root layout with metadata
│       └── globals.css           # Global styles
├── public/
│   └── assets/images/            # All images for pages
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies

```

## Key Features

✅ **Full Zee Dent Branding**
- Logo and company name throughout
- Ethiopian location (Addis Ababa)
- Authentic Ethiopian contact information
- Professional testimonials with Ethiopian names

✅ **Mobile Responsive Design**
- 320px+ mobile phones
- 375px common phones
- 414px large phones
- 768px tablets
- Desktop and ultra-wide screens
- Smooth animations with Framer Motion

✅ **Performance Optimized**
- Next.js 15 with React 19
- Image optimization
- Code splitting
- Automatic static generation
- SEO-friendly structure

✅ **Fully Functional Pages**
- Home (hero + services preview)
- About (company story + team + values)
- Services (comprehensive list with filtering)
- Contact (form + map + business hours)
- Appointment Booking (form with date/time selection)

✅ **Production Ready**
- ESLint validated
- TypeScript type-safe
- Build tested and successful
- Error handling
- Accessibility improvements

## Branding Details

**Clinic Information:**
- Name: Zee Dent Dental Clinic
- Location: Bole, Addis Ababa, Ethiopia
- Phone: +251 911 234 567
- Email: info@zeedent.com
- Hours: Monday-Saturday 8:30 AM - 6:00 PM
- Emergency: Sunday appointments available

**Social Media:**
- Instagram: https://www.instagram.com/zeedent
- Telegram: https://t.me/zeedent
- TikTok: https://www.tiktok.com/@zeedent

## Customization Guide

### Update Content
1. Home page: Edit `src/app/page.tsx`
2. About page: Edit `src/app/about/page.tsx`
3. Services: Edit `src/app/services/page.tsx`
4. Contact info: Edit `src/app/contact/page.tsx` and `src/app/components/Footer.tsx`

### Update Images
1. Replace images in `public/assets/images/`
2. Image dimensions:
   - Hero: 1920x1080px (landscape)
   - Services: 800x600px (portrait)
   - Team: 400x500px (portrait)
   - Facilities: 600x400px (landscape)

### Update Colors (Optional)
1. Edit `tailwind.config.ts`
2. Primary gold color: `#D4AF37` (primary-gold)
3. Accent: Black and White

### Update Fonts
Currently using:
- Heading: Cormorant Garamond
- Body: Nunito
- UI: Montserrat

## SEO & Analytics

**Current Metadata:**
- Title: "Zee Dent Dental Clinic | Modern Dental Care in Addis Ababa"
- Description: "Zee Dent Dental Clinic provides modern, comfortable, and professional dental care in Addis Ababa, Ethiopia."

**To Add Analytics:**
1. Google Analytics: Update `next.config.ts` or add Google Tag Manager
2. After deployment, add your tracking ID to the head

## Common Issues & Solutions

**Issue: Build fails on Vercel**
- Solution: Ensure `.next` is in `.gitignore`
- Clear cache: Vercel → Settings → Git → Purge Cache

**Issue: Images not loading**
- Solution: Check paths in `next.config.ts`
- Verify image files exist in `public/` folder

**Issue: Slow performance**
- Solution: Optimize images using online tool
- Check Vercel Analytics for bottlenecks

**Issue: Mobile layout broken**
- Solution: Test on actual devices
- Check responsive classes in Tailwind (sm:, md:, lg:)

## Support & Maintenance

- **Repository Issues**: Create issues on GitHub
- **Vercel Support**: https://vercel.com/support
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

## License

This project is licensed for Zee Dent Dental Clinic.

---

**Last Updated**: 2026-06-03
**Version**: 1.0.0 - Zee Dent Rebranding Complete
**Status**: Ready for Production
