# 🚀 Deployment Guide - SmileCare Dental Hospital Website

Complete step-by-step guide to deploy your website to production.

## Table of Contents
1. [Vercel (Easiest - Recommended)](#vercel-easiest)
2. [Netlify](#netlify)
3. [GitHub Pages with Custom Domain](#github-pages)
4. [AWS](#aws)
5. [DigitalOcean](#digitalocean)
6. [Docker & Self-Hosted](#docker)
7. [Post-Deployment](#post-deployment)

---

## Vercel (Easiest) ⭐

**Best for**: Zero-config deployment, auto-scaling, free tier suitable for most sites.

### Step 1: Prepare Code for GitHub
```bash
git init
git add .
git commit -m "Initial commit: SmileCare Dental Hospital Website"
```

### Step 2: Push to GitHub
1. Go to [github.com/new](https://github.com/new)
2. Create new repository: `dental-hospital`
3. Follow GitHub's instructions to push local code:
   ```bash
   git remote add origin https://github.com/yourusername/dental-hospital.git
   git branch -M main
   git push -u origin main
   ```

### Step 3: Deploy on Vercel
1. Visit [vercel.com](https://vercel.com)
2. Click "Sign up" or "Sign in with GitHub"
3. Authorize Vercel to access your GitHub account
4. Click "Import Project"
5. Select your `dental-hospital` repository
6. Configuration page appears:
   - **Project Name**: dental-hospital (auto-filled)
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./ (already set)
   - Leave environment variables empty for now
7. Click "Deploy"
8. Wait for deployment (usually 1-2 minutes)

### Step 4: Your Site is Live! 🎉
- Default URL: `https://dental-hospital.vercel.app`
- Can be customized to: `yourdomain.com`

### Step 5: Add Custom Domain (Optional)
1. In Vercel dashboard, go to "Settings" → "Domains"
2. Enter your domain: `smiledental.com`
3. Vercel shows DNS records to add
4. Log into your domain registrar
5. Add the CNAME records Vercel provides
6. Wait 24-48 hours for DNS to propagate

### Step 6: Set Environment Variables (If Needed)
1. Settings → Environment Variables
2. Add from `.env.example` if you have API endpoints
3. Redeploy automatically

**Pros**: 
- ✅ Automatic deployments on git push
- ✅ Free SSL/HTTPS
- ✅ CDN included
- ✅ 1-click rollbacks
- ✅ Built-in analytics

**Cons**: None really for this use case

---

## Netlify

**Best for**: Git-connected deployment with easy rollback.

### Step 1: Push to GitHub (Same as above)

### Step 2: Deploy on Netlify
1. Visit [netlify.com](https://netlify.com)
2. Click "Sign up with GitHub"
3. Authorize Netlify
4. Click "New site from Git"
5. Select your `dental-hospital` repository
6. Configure:
   - **Build command**: `npm run build` (auto-filled)
   - **Publish directory**: `.next` (leave default)
   - Environment: Leave empty
7. Click "Deploy site"
8. Wait for deployment

### Step 3: Custom Domain
1. Domain settings → Add custom domain
2. Follow DNS setup instructions
3. Update domain registrar DNS records

**Pros**:
- ✅ Easy Git integration
- ✅ Continuous deployment
- ✅ Good analytics
- ✅ Free tier generous

**Cons**: Slightly slower builds than Vercel

---

## GitHub Pages

**Best for**: Static sites, free hosting, perfect for portfolio.

**Note**: Requires building as static site (not optimal for Next.js dynamic features)

### Step 1: Update next.config.ts
```typescript
const nextConfig: NextConfig = {
  output: 'export',
  // ... other config
}
```

### Step 2: Update package.json
```json
{
  "scripts": {
    "build": "next build && next export",
    "deploy": "gh-pages -d out"
  }
}
```

### Step 3: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 4: Deploy
```bash
npm run deploy
```

### Step 5: Configure GitHub Pages
1. Go to Settings → Pages
2. Source: Deploy from branch
3. Branch: gh-pages
4. Folder: / (root)
5. Save

Your site is now at `https://yourusername.github.io/dental-hospital`

---

## AWS (EC2)

**Best for**: Full control, scalability, professional deployments.

### Step 1: Launch EC2 Instance
1. Go to [AWS Console](https://console.aws.amazon.com)
2. EC2 → Launch Instance
3. Choose Ubuntu 24.04 LTS
4. Instance type: t3.micro (free tier)
5. Create/use key pair
6. Security group: Allow ports 22, 80, 443
7. Launch

### Step 2: SSH into Instance
```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@your-instance-ip
```

### Step 3: Install Dependencies
```bash
sudo apt update
sudo apt upgrade -y
sudo apt install nodejs npm git nginx -y

# Install Node 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

### Step 4: Clone Repository
```bash
cd /var/www
sudo git clone https://github.com/yourusername/dental-hospital.git
cd dental-hospital
sudo chown -R ubuntu:ubuntu /var/www/dental-hospital
```

### Step 5: Install & Build
```bash
npm install
npm run build
```

### Step 6: Setup PM2 (Process Manager)
```bash
sudo npm install -g pm2

# Start the app
pm2 start npm --name "dental-hospital" -- start

# Configure to restart on reboot
pm2 startup
pm2 save
```

### Step 7: Configure Nginx as Reverse Proxy
Create `/etc/nginx/sites-available/default`:
```nginx
server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name _;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Restart Nginx:
```bash
sudo systemctl restart nginx
```

### Step 8: Setup SSL with Let's Encrypt
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com
```

Your site is now live at `https://yourdomain.com`

**Pros**:
- ✅ Full control
- ✅ Scalable
- ✅ Affordable
- ✅ Professional setup

**Cons**: 
- Requires server management
- More technical setup

---

## DigitalOcean (Simplest Self-Hosting)

**Best for**: Simple, affordable, well-documented.

### Step 1: Create Droplet
1. Go to [digitalocean.com](https://digitalocean.com)
2. Create → Droplets
3. Choose Ubuntu 24.04
4. Select $6/month plan
5. Add SSH key
6. Create droplet

### Step 2: Setup (Same as AWS)
Follow steps 2-8 from AWS guide above

### Step 3: Point Domain
1. In DigitalOcean dashboard
2. Domains → Add Domain
3. Update registrar NS records to DigitalOcean's nameservers
4. Create A record pointing to your droplet IP

**Cost**: $6/month (~$72/year)

---

## Docker & Docker Compose

**Best for**: Containerized deployment, consistent environments.

### Step 1: Create Dockerfile
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "start"]
```

### Step 2: Create docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

### Step 3: Build & Run
```bash
docker-compose up -d

# Check logs
docker-compose logs -f app
```

### Step 4: Deploy on Services
- **Render**: Connect GitHub, auto-deploys
- **Railway**: Git-connected deployment
- **Heroku**: Old but still works
- **Your own VPS**: Docker Swarm or Kubernetes

---

## Post-Deployment Checklist

### ✅ Test Everything
- [ ] Mobile responsiveness
- [ ] Form submission
- [ ] Navigation links
- [ ] Mobile menu
- [ ] All images load
- [ ] Fonts render correctly
- [ ] Contact info is correct
- [ ] Phone numbers are clickable
- [ ] Email links work

### ✅ Performance
- [ ] Check Google PageSpeed Insights
- [ ] Optimize images
- [ ] Enable caching headers
- [ ] Test on slow 3G

### ✅ SEO
- [ ] Meta tags are correct
- [ ] OG image is set
- [ ] Schema.org markup added
- [ ] Robots.txt created
- [ ] Sitemap.xml created
- [ ] Google Search Console verified
- [ ] Google Analytics added

### ✅ Security
- [ ] HTTPS enabled
- [ ] SSL certificate valid
- [ ] Security headers set
- [ ] Rate limiting on forms
- [ ] No API keys exposed

### ✅ Monitoring
- [ ] Uptime monitoring enabled
- [ ] Error tracking setup
- [ ] Analytics dashboard working
- [ ] Backup system in place

### ✅ Automation
- [ ] Auto-deploy on git push
- [ ] Auto-SSL renewal configured
- [ ] Backup scheduled
- [ ] Log rotation setup

---

## Monitoring After Deployment

### Google Search Console
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property: your domain
3. Verify ownership via DNS or HTML file
4. Submit sitemap: `yourdomain.com/sitemap.xml`

### Google Analytics
1. Get tracking ID from Google Analytics
2. Add to environment variables
3. Set up goal tracking for:
   - Appointment bookings
   - Phone clicks
   - Contact form submissions

### Uptime Monitoring
Free options:
- [UptimeRobot](https://uptimerobot.com) - Best for simple sites
- [Statuspage.io](https://statuspage.io) - Professional status page
- [Pingdom](https://www.pingdom.com) - Good analytics

Setup:
1. Create account
2. Add website URL
3. Set check interval (every 5 minutes)
4. Add email alerts

### Performance Monitoring
- [Google PageSpeed Insights](https://pagespeed.web.dev)
- [GTmetrix](https://gtmetrix.com) - Detailed reports
- [WebPageTest](https://www.webpagetest.org) - Advanced testing

---

## Troubleshooting Deployment

### Build Fails
```bash
# Clear build cache
rm -rf .next
npm install
npm run build
```

### Deployments Hanging
- Check buildlog/logs for errors
- Verify package.json scripts
- Ensure all dependencies installed

### Site Shows 404
- Check build output folder
- Verify root path config
- Ensure proper rewrites

### Domain Not Working
- Wait 24-48 hours for DNS
- Check DNS records in your registrar
- Use [whatsmydns.net](https://whatsmydns.net) to check propagation

### Performance Issues
- Optimize images to WebP
- Enable compression
- Use CDN
- Check server resources
- Reduce database queries

---

## Cost Comparison

| Platform | Cost | Best For |
|----------|------|----------|
| Vercel | Free - $20/mo | Easiest, recommended |
| Netlify | Free - $19/mo | Git-connected |
| GitHub Pages | Free | Static sites |
| Render | $7/mo | Simple apps |
| Railway | $5/mo | Quick deployments |
| AWS | $0-20/mo | Full control |
| DigitalOcean | $6/mo | Affordable VPS |
| Heroku | $7/mo | Easy but pricey |

---

## Rollback Plan

### If Something Goes Wrong

**Vercel**: Dashboard → Deployments → Click previous → Redeploy
**Netlify**: Deploys → Click previous → Restore
**Git-based**: `git revert` + push
**Self-hosted**: `pm2 restart` or previous Docker image

Always keep backups!

---

## Next Steps After Deployment

1. **Monitor**: Set up uptime monitoring
2. **Analytics**: Track user behavior
3. **Feedback**: Get patient reviews
4. **Iterate**: Update content regularly
5. **Maintain**: Security updates, backups
6. **Scale**: If needed, upgrade servers

---

**Questions?** Refer to platform-specific docs or contact support.

**Happy deploying!** 🚀
