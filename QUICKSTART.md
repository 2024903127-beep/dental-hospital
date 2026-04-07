# 🚀 Quick Start Guide

Get the website running in 5 minutes.

## Prerequisites
- Node.js 18+ installed ([download](https://nodejs.org))
- Git installed ([download](https://git-scm.com))
- A code editor (VS Code recommended)

## 5-Minute Setup

### 1. Clone/Download the Project
```bash
git clone https://github.com/yourusername/dental-hospital.git
cd dental-hospital
```

Or download ZIP and extract.

### 2. Install Dependencies (2 minutes)
```bash
npm install
```

### 3. Start Development Server (instant)
```bash
npm run dev
```

### 4. Open in Browser
Go to: **http://localhost:3000**

### 5. Start Editing
- Edit `lib/data.ts` to change hospital info
- Edit components in `components/` folder
- Changes save automatically ✨

---

## Common Tasks

### Change Hospital Name
`lib/data.ts` → `HOSPITAL_INFO.name`

### Update Services
`lib/data.ts` → `SERVICES` array

### Change Colors
`tailwind.config.ts` → `colors` section

### Add Images
1. Add image to `public/images/` folder
2. Import in component:
   ```typescript
   import Image from 'next/image'
   <Image src="/images/your-image.jpg" alt="Description" />
   ```

### Modify Contact Info
`lib/data.ts` → `HOSPITAL_INFO`

### Update Doctor Profiles
`lib/data.ts` → `DOCTORS` array

---

## Ready to Deploy?

### Quick Deploy to Vercel (Recommended)
```bash
# 1. Push to GitHub
git add .
git commit -m "Ready for deployment"
git push origin main

# 2. Go to vercel.com
# 3. Click "Import Project"
# 4. Select your repository
# 5. Click "Deploy"
# Done! ✅
```

### Deploy to Netlify
1. Push to GitHub
2. Go to netlify.com
3. Click "New site from Git"
4. Select repository
5. Done! ✅

See `DEPLOYMENT.md` for detailed instructions.

---

## File Locations

| What | Where |
|------|-------|
| Hospital Info | `lib/data.ts` |
| Services | `lib/data.ts` |
| Doctors | `lib/data.ts` |
| Components | `components/` |
| Colors | `tailwind.config.ts` |
| Images | `public/` |
| Pages | `app/` |
| Styles | `app/globals.css` |

---

## Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Dependencies won't install?
```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors?
```bash
npx tsc --noEmit
```

---

## Next Steps

1. ✅ Customize hospital info
2. ✅ Update services and doctors
3. ✅ Add real images
4. ✅ Test on mobile
5. ✅ Deploy to Vercel/Netlify
6. ✅ Set up custom domain
7. ✅ Add Google Analytics

---

## Need Help?

- **Setup Issues**: Check `README.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Error Messages**: Check browser console (F12)
- **Code Questions**: Check component comments

---

**Ready to go live?** Pick a deployment platform from `DEPLOYMENT.md` and follow the steps.

Good luck! 🦷✨
