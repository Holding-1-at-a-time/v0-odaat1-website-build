# Landing Pages Launch Checklist
## One Detail At A Time LLC - Production Deployment

---

## Pre-Launch Verification (Complete These First)

### 1. Convex Database Setup
- [ ] Run `npx convex dev` locally
- [ ] Verify `leads` table created successfully
- [ ] Test lead submission from one landing page
- [ ] Confirm leads appearing in Convex dashboard
- [ ] Set up Convex production deployment
- [ ] Add `NEXT_PUBLIC_CONVEX_URL` to Vercel environment variables

### 2. Environment Variables Check
- [ ] `NEXT_PUBLIC_CONVEX_URL` - Convex deployment URL
- [ ] `BLOB_READ_WRITE_TOKEN` - Vercel Blob storage (already configured)
- [ ] Add any analytics tracking IDs (GA4, GTM, etc.)

### 3. Content Review
- [ ] Replace AI-generated images with real business photos (priority)
- [ ] Verify business hours are correct (Monday closed, Tue-Sun 7am-10pm)
- [ ] Confirm phone number (726) 207-1007 is correct
- [ ] Verify address: 11692 Bricken Circle, San Antonio, TX 78233
- [ ] Check that 10% charity donation is accurate
- [ ] Review pricing on calculator components

### 4. Forms Testing
- [ ] Test lead form on `/landing/ceramic-coating`
- [ ] Test lead form on `/landing/paint-correction`
- [ ] Test lead form on `/landing/auto-detailing`
- [ ] Test form on mobile device
- [ ] Verify email notifications (if configured)
- [ ] Test form validation (required fields)
- [ ] Check success/error messages display correctly

### 5. Mobile Responsiveness
- [ ] Test all landing pages on iPhone (Safari)
- [ ] Test all landing pages on Android (Chrome)
- [ ] Verify sticky CTA appears correctly
- [ ] Check that forms are easy to fill on mobile
- [ ] Test click-to-call phone links work
- [ ] Verify images load and display properly
- [ ] Check navigation menu on mobile

### 6. SEO Validation
- [ ] Run Google Rich Results Test on 3-5 landing pages
- [ ] Verify schema markup passes validation
- [ ] Check sitemap.xml loads at `https://odaat1.com/sitemap.xml`
- [ ] Confirm robots.txt is correct
- [ ] Test meta tags with SEO extension (e.g., SEO Meta in 1 Click)
- [ ] Verify Open Graph tags for social sharing

---

## Launch Day Tasks

### Step 1: Deploy to Production
\`\`\`bash
# Ensure all changes committed to Git
git add .
git commit -m "Launch landing pages system"
git push origin main

# Vercel will auto-deploy
# Monitor build at vercel.com/dashboard
\`\`\`

### Step 2: Verify Deployment
- [ ] Visit https://odaat1.com/landing/ceramic-coating
- [ ] Visit https://odaat1.com/landing/paint-correction
- [ ] Visit https://odaat1.com/landing/auto-detailing
- [ ] Check that all images load
- [ ] Submit test lead form
- [ ] Verify lead appears in Convex dashboard

### Step 3: Google Search Console
- [ ] Submit new sitemap to Google Search Console
- [ ] Request indexing for top 5 landing pages:
  - /landing/ceramic-coating
  - /landing/paint-correction
  - /landing/auto-detailing
  - /landing/ceramic-coating-stone-oak
  - /landing/auto-detailing-medical-center

### Step 4: Google Business Profile
- [ ] Create post linking to `/landing/ceramic-coating`
- [ ] Create post linking to `/landing/auto-detailing`
- [ ] Add landing page URLs to website field
- [ ] Update services section with landing page links

---

## Post-Launch (First Week)

### Analytics Setup
- [ ] Install Google Analytics 4
- [ ] Set up conversion tracking for form submissions
- [ ] Configure Google Tag Manager (optional)
- [ ] Set up goals for:
  - Form submissions
  - Phone clicks
  - 2+ minutes time on page
  - Scroll to 75% depth

### Monitoring
- [ ] Check form submissions daily
- [ ] Monitor Google Search Console for errors
- [ ] Track page speed with PageSpeed Insights
- [ ] Review mobile usability reports
- [ ] Check for broken links weekly

### Initial Optimizations
- [ ] Replace placeholder images with real photos
- [ ] Add actual customer testimonials with photos
- [ ] Update any pricing that needs adjustment
- [ ] A/B test headline variations on top pages

---

## Marketing Launch (First Month)

### Local SEO
- [ ] Create Google Business Profile posts for each service
- [ ] Submit to local San Antonio directories
- [ ] Get listed on:
  - Yelp with website links
  - Angie's List
  - Thumbtack
  - Yellow Pages
  - Local Chamber of Commerce

### Social Media
- [ ] Share landing pages on Facebook
- [ ] Post on Instagram with links in bio
- [ ] Create LinkedIn posts for business services
- [ ] Join San Antonio local groups and share (appropriately)

### Paid Advertising (Optional)
- [ ] Set up Google Local Services Ads
- [ ] Create Google Ads campaigns targeting:
  - "ceramic coating san antonio"
  - "paint correction san antonio"
  - "auto detailing san antonio"
  - Neighborhood-specific keywords
- [ ] Facebook/Instagram ads targeting San Antonio
- [ ] Nextdoor sponsored posts for neighborhood targeting

---

## Success Metrics to Track

### Week 1 Goals
- 20+ landing page visits
- 3-5 form submissions
- 10+ phone clicks
- 0 technical errors

### Month 1 Goals
- 500+ landing page visits
- 50+ form submissions
- 5% form conversion rate
- 100+ phone clicks
- 10+ keyword rankings in top 20

### Month 3 Goals
- 2000+ landing page visits
- 200+ form submissions
- 8% form conversion rate
- 20+ keywords in top 10
- 50+ organic leads per month

---

## Troubleshooting Common Issues

### Forms Not Submitting
1. Check Convex Cloud dashboard logs (view function logs and errors)
2. Verify `NEXT_PUBLIC_CONVEX_URL` environment variable
3. Check browser DevTools Network tab for failed requests
4. Review Convex error logs and Vercel build logs
5. Test Convex mutations manually in dashboard

### Images Not Loading
1. Verify Blob storage token is correct
2. Check image paths in public folder
3. Clear Vercel build cache and redeploy
4. Inspect network tab for 404 errors

### Schema Markup Errors
1. Use Google Rich Results Test
2. Validate JSON-LD syntax
3. Check for missing required fields
4. Ensure all URLs are absolute (https://)

### Mobile Display Issues
1. Test on actual devices, not just browser DevTools
2. Check viewport meta tag in layout
3. Verify Tailwind responsive classes
4. Test on multiple screen sizes

---

## Emergency Contacts

### Technical Support
- Vercel Dashboard: https://vercel.com/dashboard
- Convex Dashboard: https://dashboard.convex.dev
- GitHub Repository: [your-repo-url]

### Service Providers
- Domain Registrar: [where odaat1.com is registered]
- Hosting: Vercel
- Database: Convex
- Email: [email provider]

---

## Final Pre-Launch Checklist

**BEFORE going live with advertising:**
- [ ] All forms tested and working
- [ ] Real business photos uploaded (replace AI images)
- [ ] Pricing confirmed accurate
- [ ] Phone number click-to-call tested
- [ ] Mobile experience verified
- [ ] Convex leads dashboard accessible
- [ ] Process for responding to leads in place
- [ ] Staff trained on how to follow up
- [ ] 20% deposit policy confirmed with payment processing

**You're ready to launch when:**
✅ All forms capture leads successfully
✅ Schema markup validates without errors
✅ Mobile experience is excellent
✅ Real photos replace placeholders
✅ Team is ready to respond to leads within 2 hours

---

## Launch Status

Current Status: **READY FOR TECHNICAL LAUNCH**

Remaining Before Marketing:
1. Replace AI images with real photos
2. Set up Google Analytics tracking
3. Train team on lead response process
4. Confirm payment processing for deposits

**Estimated Time to Full Launch: 3-5 days**

---

Good luck with your launch! 🚀

This landing page system is production-ready and optimized for maximum conversions in the San Antonio market.
