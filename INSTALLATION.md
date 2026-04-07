# 📦 Installation & Setup Guide

Complete step-by-step guide to get the website running.

## System Requirements

### Minimum Requirements
- **Node.js**: 18.17+ (LTS recommended)
- **npm**: 9+ (comes with Node.js)
- **Disk Space**: 500MB
- **RAM**: 2GB minimum
- **OS**: Windows, macOS, or Linux

### Installation Time
- First-time setup: 5-10 minutes
- Subsequent runs: Instant

---

## Installation Steps

### Step 1: Install Node.js

#### macOS (Using Homebrew)
```bash
brew install node
node --version  # Should show v18.17 or higher
```

#### Windows
1. Download from [nodejs.org](https://nodejs.org)
2. Run installer, follow prompts
3. Open PowerShell, verify:
```bash
node --version
npm --version
```

#### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Linux (Using nvm - Recommended)
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

---

### Step 2: Get the Project Code

#### Option A: Clone from GitHub (Recommended)
```bash
git clone https://github.com/yourusername/dental-hospital.git
cd dental-hospital
```

#### Option B: Download ZIP
1. Go to GitHub repository
2. Click "Code" → "Download ZIP"
3. Extract to a folder
4. Open terminal in that folder

#### Option C: Copy Files
Copy all files to your project folder and navigate there:
```bash
cd path/to/your/project
```

---

### Step 3: Install Dependencies

```bash
npm install
```

This will:
- Read `package.json`
- Download all dependencies (~500MB)
- Install Next.js, React, TypeScript, Tailwind CSS
- Create `node_modules/` folder

**Time**: 2-5 minutes depending on internet speed

---

### Step 4: Verify Installation

```bash
npm run build
```

This will:
- Compile TypeScript
- Build Next.js application
- Create `.next/` folder

If successful, you'll see:
```
✓ Compiled successfully
✓ Ready for production
```

---

### Step 5: Start Development Server

```bash
npm run dev
```

You should see:
```
  ▲ Next.js 14.1.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 1234ms
```

---

### Step 6: Open in Browser

Click on `http://localhost:3000` or manually open browser and go to:
```
http://localhost:3000
```

🎉 **Website is now running!**

---

## Project Structure After Installation

After running `npm install`, your folder will look like:
```
dental-hospital/
├── node_modules/          # ← Created by npm install (500MB+)
├── .next/                 # ← Created by npm run build
├── app/
├── components/
├── lib/
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.ts
├── .env.example
├── .gitignore
├── .eslintrc.json
├── README.md
├── DEPLOYMENT.md
├── QUICKSTART.md
└── ARCHITECTURE.md
```

---

## Daily Development Workflow

### Morning - Start Development
```bash
cd path/to/dental-hospital
npm run dev
```
Then open `http://localhost:3000`

### Edit Files
1. Make changes to any file in `components/`, `lib/`, or `app/`
2. Save the file
3. Browser automatically refreshes
4. See your changes instantly

### Stop Development Server
Press `Ctrl + C` in terminal

### Evening - Commit Changes
```bash
git add .
git commit -m "Updated hospital info and services"
git push origin main
```

---

## Common Commands

### Development
```bash
npm run dev              # Start dev server (port 3000)
npm run dev -- -p 3001  # Use different port
```

### Production
```bash
npm run build            # Build for production
npm run start            # Run production server
```

### Code Quality
```bash
npm run lint             # Check for code issues
npm run lint --fix       # Auto-fix issues
```

### Cleanup
```bash
npm cache clean --force  # Clear npm cache
rm -rf node_modules      # Delete node_modules
npm install              # Reinstall everything
```

---

## Customizing After Installation

### 1. Update Hospital Information
Edit `lib/data.ts`:
```typescript
export const HOSPITAL_INFO = {
  name: 'Your Hospital Name',           // Change here
  phone: '+91 YOUR-NUMBER',             // Change here
  email: 'your@email.com',              // Change here
  address: 'Your Address',              // Change here
  // ...
}
```

Save file → Browser refreshes automatically ✨

### 2. Update Services
Edit `lib/data.ts` → `SERVICES` array:
```typescript
{
  id: 'your-service',
  name: 'Your Service Name',            // Change here
  description: 'Description',           // Change here
  icon: '🆕',                           // Change here (emoji)
  details: 'More details',              // Change here
}
```

### 3. Add/Update Doctors
Edit `lib/data.ts` → `DOCTORS` array:
```typescript
{
  id: 'dr-smith',
  name: 'Dr. Smith',                    // Change here
  specialization: 'Orthodontist',       // Change here
  experience: '10 years',               // Change here
  bio: 'Short bio...',                  // Change here
  image: '👨‍⚕️',                          // Change emoji here
}
```

### 4. Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: {
    50: '#f0f9ff',
    500: '#0ea5e9',    // Change blue shade
    // ...
  }
}
```

### 5. Add Real Images
1. Create `public/images/` folder
2. Add your images (jpg, png, webp)
3. Use in components:
```typescript
<img src="/images/your-image.jpg" alt="Description" />
```

---

## Troubleshooting Installation

### Issue: "npm: command not found"
**Solution**: Node.js not installed
```bash
# Install Node.js from nodejs.org
# Or use nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

### Issue: "Port 3000 already in use"
**Solution**: Kill process or use different port
```bash
# Use different port
npm run dev -- -p 3001

# Or kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Issue: "Module not found" error
**Solution**: Dependencies not installed
```bash
npm install
```

### Issue: "permission denied" on macOS/Linux
**Solution**: Fix permissions
```bash
sudo chown -R $USER ~/path/to/dental-hospital
```

### Issue: "Build fails" with TypeScript errors
**Solution**: Clear cache and rebuild
```bash
rm -rf .next
npm run build
```

### Issue: Slow npm install
**Solution**: Clear cache and use different registry
```bash
npm cache clean --force
npm install --legacy-peer-deps
```

---

## Verifying Installation

Run this command to verify everything works:
```bash
npm run build && npm run dev
```

You should see:
1. ✅ Build successful
2. ✅ Server started
3. ✅ Visit `http://localhost:3000`

Test these features:
- [ ] Page loads
- [ ] Navigation works
- [ ] Mobile menu opens (on mobile/tablet view)
- [ ] Form validation works
- [ ] All sections visible
- [ ] Images load
- [ ] No console errors (F12)

---

## Git Setup (Optional but Recommended)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit: SmileCare Dental Hospital"
```

### Connect to GitHub
```bash
git remote add origin https://github.com/yourusername/dental-hospital.git
git branch -M main
git push -u origin main
```

### Daily Commits
```bash
git add .
git commit -m "Updated doctor profiles"
git push origin main
```

---

## Next Steps After Installation

1. ✅ **Test locally** - Make sure everything runs
2. ✅ **Customize** - Update hospital info, colors, etc.
3. ✅ **Add content** - Services, doctors, testimonials
4. ✅ **Test again** - Mobile, tablet, desktop
5. ✅ **Push to GitHub** - Git commit and push
6. ✅ **Deploy** - Follow `DEPLOYMENT.md`

---

## System-Specific Notes

### macOS
- Homebrew makes everything easy
- May need Xcode command line tools
- If issues, run: `xcode-select --install`

### Windows
- Use PowerShell or CMD (not Git Bash initially)
- May need to restart after Node installation
- If npm doesn't work, restart computer

### Linux
- Make sure `build-essential` is installed
- May need to use `sudo` for npm commands
- Use nvm for easier Node management

---

## IDE Setup (Recommended: VS Code)

### 1. Install VS Code
[Download](https://code.visualstudio.com)

### 2. Recommended Extensions
- **ES7+ React/Redux/React-Native snippets**
- **Tailwind CSS IntelliSense**
- **TypeScript Vue Plugin (Volar)**
- **Prettier - Code formatter**
- **Thunder Client** (for API testing)

### 3. Open Project
```bash
code .
```

### 4. Start Development
Use VS Code terminal (Ctrl + `)

---

## Performance Tips

### Make Builds Faster
```bash
# Development (fastest, no optimizations)
npm run dev

# Incremental build (faster than full build)
npm run build

# Production (slowest, highly optimized)
npm run build && npm run start
```

### Make npm Install Faster
```bash
# Use npm v7+ (comes with Node 16+)
node --version  # Should be 18+

# Clean cache before installing
npm cache clean --force
npm install
```

---

## Storage Requirements

| Component | Size |
|-----------|------|
| Node.js | ~100MB |
| node_modules | ~500MB |
| .next build | ~50MB |
| Source code | ~10MB |
| **Total** | **~660MB** |

Make sure you have at least 1GB free space.

---

## System Compatibility

### ✅ Fully Supported
- macOS 10.14+
- Windows 10+
- Ubuntu 20.04+
- Any Linux with Node.js 18+

### ✅ Should Work
- Older macOS (10.12+)
- Windows 7/8 (with Node compatibility)
- CentOS, Fedora, Arch Linux

### ❌ Not Supported
- Very old systems (pre-2015)
- 32-bit operating systems
- Node.js below 18

---

## Still Having Issues?

### Check Node Installation
```bash
node --version     # Should be v18+
npm --version      # Should be 9+
which node         # Show Node location
```

### Check Project Files
```bash
ls -la                # See all files
cat package.json      # Show dependencies
npm list              # Show installed packages
```

### Review Error Messages
- Error in browser console (F12)
- Error in terminal output
- Check `README.md` and `ARCHITECTURE.md`

### Get Help
- Google the error message
- Check [Next.js docs](https://nextjs.org)
- Check [Tailwind docs](https://tailwindcss.com)
- Ask on Stack Overflow

---

## Quick Reference

```bash
# One-line setup
git clone <repo> && cd dental-hospital && npm install && npm run dev

# Open browser
http://localhost:3000

# Edit hospital info
nano lib/data.ts

# Deploy to Vercel
git push origin main  # Automatic deployment if connected
```

---

**Congratulations! You now have a production-ready dental hospital website.** 🚀

For next steps, see `QUICKSTART.md` or `DEPLOYMENT.md`.
