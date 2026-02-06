# Deployment Guide - Vercel

## Quick Deploy (5 Minutes)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Dr. Maya Reynolds therapy website"

# Create main branch
git branch -M main

# Add your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Select your repository
4. Vercel will auto-detect Next.js settings
5. Click **Deploy**

That's it! Vercel will:
- Install dependencies
- Build the project
- Deploy to a production URL
- Provide a live link (e.g., `your-project.vercel.app`)

### Step 3: Add Custom Domain (Optional)

1. In Vercel dashboard → **Settings** → **Domains**
2. Add your domain (e.g., `drreynoldstherapy.com`)
3. Update DNS records as instructed
4. SSL certificate is automatic

---

## Environment Variables (If Needed)

If you add form backend, analytics, or API integrations:

1. In Vercel dashboard → **Settings** → **Environment Variables**
2. Add variables:
   ```
   NEXT_PUBLIC_FORM_ENDPOINT=your_endpoint
   NEXT_PUBLIC_GA_ID=your_google_analytics_id
   ```
3. Redeploy

---

## Custom Configuration

### vercel.json (if needed)

Create `vercel.json` in root for custom settings:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["sfo1"]
}
```

---

## Build Output

Expected build log:
```
✓ Creating an optimized production build
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (7/7)
✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    8.2 kB         95.3 kB
└ ○ /_not-found                          871 B          87.9 kB
```

---

## Post-Deployment Checklist

- [ ] Test all sections on live site
- [ ] Verify mobile responsiveness
- [ ] Check form submission (if backend connected)
- [ ] Test navigation links
- [ ] Confirm SEO meta tags (view source)
- [ ] Run Lighthouse audit
- [ ] Test on multiple browsers
- [ ] Add to Google Search Console

---

## Troubleshooting

### Build Fails
- Check `package.json` dependencies
- Ensure all TypeScript errors are resolved
- Review build logs in Vercel dashboard

### Images Not Loading
- Verify image paths are correct
- Check file names match exactly (case-sensitive)
- Ensure images are in `/public/images/`

### Styling Issues
- Clear browser cache
- Check Tailwind config
- Verify globals.css is imported

---

## Continuous Deployment

Every push to `main` branch will auto-deploy:

```bash
git add .
git commit -m "Update copy on services section"
git push origin main
```

Vercel will:
1. Detect the push
2. Build automatically
3. Deploy to production
4. Update live site (usually < 2 minutes)

---

## Domain Setup Details

### Buy Domain
Recommended registrars:
- Namecheap
- Google Domains
- Cloudflare

### DNS Records
Vercel will provide specific records, typically:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### SSL Certificate
- Automatically provisioned by Vercel
- Renews automatically
- No action required

---

## Performance Optimization

Vercel provides:
- ✅ Edge Network (global CDN)
- ✅ Image optimization
- ✅ Automatic compression
- ✅ HTTP/2 & HTTP/3
- ✅ Caching headers

Expected Lighthouse scores:
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

---

## Monitoring

### Vercel Analytics (Free)
Enable in dashboard → **Analytics** tab

Tracks:
- Page views
- Visitor metrics
- Performance scores
- Web Vitals

### Google Analytics (Optional)
1. Get GA tracking ID
2. Add to environment variables
3. Install `@next/third-parties`
4. Add to layout

---

## Support

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)
- Community: [github.com/vercel/next.js/discussions](https://github.com/vercel/next.js/discussions)

---

**Your site is now live and ready to help people heal! 🌱**
