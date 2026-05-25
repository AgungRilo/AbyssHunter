# 🚀 Abyss Hunter - Setup & Installation Guide

## Table of Contents
1. [Development Setup](#development-setup)
2. [Project Structure](#project-structure)
3. [Running Locally](#running-locally)
4. [Deployment Guide](#deployment-guide)
5. [PWA Configuration](#pwa-configuration)
6. [Troubleshooting](#troubleshooting)

---

## Development Setup

### System Requirements
- **Node.js**: 16.0.0 atau lebih tinggi
- **npm**: 8.0.0 atau lebih tinggi
- **Git**: Optional (untuk version control)
- **Browser**: Chrome, Firefox, Safari, atau Edge (modern versions)

### Step-by-Step Installation

#### 1. Clone/Download Project
```bash
# Jika menggunakan git
git clone <repository-url>
cd abyss-hunter

# Atau extract dari ZIP jika download
cd abyss-hunter
```

#### 2. Install Dependencies
```bash
npm install
```

Ini akan install:
- React 18
- Redux Toolkit
- Redux-Persist
- Vite
- Dan dependencies lainnya

#### 3. Verify Installation
```bash
npm list
```

Pastikan output menunjukkan version yang correct

### Project File Organization

```
abyss-hunter/
│
├── public/                    # Static files
│   ├── index.html            # HTML entry point
│   ├── sw.js                 # Service Worker
│   └── manifest.json         # PWA manifest
│
├── src/                      # Source code
│   ├── App.jsx              # Root component
│   ├── App.css              # Global styles
│   ├── main.jsx             # React entry point
│   │
│   ├── pages/               # Page components
│   │   ├── GameMain.jsx
│   │   └── GameMain.css
│   │
│   ├── components/          # Reusable components
│   │   ├── ClassSelection.jsx
│   │   ├── Battle.jsx
│   │   ├── Inventory.jsx
│   │   ├── Shop.jsx
│   │   ├── Blacksmith.jsx
│   │   ├── DungeonSelect.jsx
│   │   └── [Component].css
│   │
│   ├── store/               # Redux store
│   │   ├── store.js        # Store configuration
│   │   └── slices/         # Redux slices
│   │       ├── playerSlice.js
│   │       ├── inventorySlice.js
│   │       ├── battleSlice.js
│   │       ├── dungeonSlice.js
│   │       ├── shopSlice.js
│   │       ├── blacksmithSlice.js
│   │       └── prestigeSlice.js
│   │
│   └── utils/              # Utility functions
│       └── gameCalculations.js
│
├── package.json            # Dependencies & scripts
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

---

## Running Locally

### Development Mode
```bash
npm run dev
```

Output:
```
  VITE v5.0.8  ready in 234 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

Browser akan auto-open ke `http://localhost:3000`

### Features dalam Dev Mode
- ✅ Hot Module Replacement (HMR) - refresh otomatis saat code berubah
- ✅ Source maps untuk debugging
- ✅ Redux DevTools integration
- ✅ React Developer Tools
- ✅ Service Worker testing

### Build untuk Production
```bash
npm run build
```

Menghasilkan optimized bundle di folder `dist/`:
```
dist/
├── index.html
├── assets/
│   ├── index-xxxxx.js      # Main bundle
│   └── index-xxxxx.css     # Styles
└── manifest.json           # PWA manifest
```

### Preview Production Build
```bash
npm run preview
```

Akan start local server dengan production build.

---

## Deployment Guide

### Option 1: Deploy ke Vercel (Recommended)

**Keuntungan:**
- Otomatis build & deploy
- CDN global
- HTTPS gratis
- Environment variables support

**Steps:**

1. **Create Vercel Account**
   - Kunjungi https://vercel.com
   - Sign up dengan GitHub/GitLab/Bitbucket

2. **Connect Repository**
   - Click "New Project"
   - Select GitHub repository
   - Klik "Import"

3. **Configure Build**
   ```
   Framework: Vite
   Build Command: npm run build
   Output Directory: dist
   Environment Variables: (none needed for basic setup)
   ```

4. **Deploy**
   ```
   Click "Deploy"
   ```

5. **Verifikasi**
   - Game akan live di `<your-project>.vercel.app`
   - Setiap push ke main branch auto-deploy

**Vercel Config File (optional):**
```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "env": {
    "VITE_API_URL": "@vite_api_url"
  }
}
```

### Option 2: Deploy ke Netlify

1. **Connect GitHub**
   - Kunjungi https://netlify.com
   - Click "New site from Git"
   - Select GitHub account

2. **Configure**
   ```
   Build command: npm run build
   Publish directory: dist
   ```

3. **Deploy**
   - Netlify akan auto-build saat push
   - URL: `<your-site>.netlify.app`

**Netlify Config File:**
```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: Deploy ke GitHub Pages

1. **Setup Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/abyss-hunter.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Settings → Pages
   - Source: GitHub Actions

3. **Create Workflow File**
   ```yaml
   # .github/workflows/deploy.yml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: ["main"]

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: "18"
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v2
           with:
             path: "dist"
         - uses: actions/deploy-pages@v2
   ```

4. **Update vite.config.js**
   ```js
   export default defineConfig({
     base: '/abyss-hunter/',  // jika repo name bukan username.github.io
     // ... rest config
   })
   ```

### Option 4: Manual Deployment ke Host VPS/Server

1. **Build Project**
   ```bash
   npm run build
   ```

2. **Upload Files**
   ```bash
   # Via FTP/SFTP
   scp -r dist/* user@host:/var/www/abyss-hunter/
   
   # Via rsync
   rsync -avz dist/ user@host:/var/www/abyss-hunter/
   ```

3. **Configure Web Server**

   **Nginx:**
   ```nginx
   server {
     listen 80;
     server_name abyss-hunter.com;
     
     root /var/www/abyss-hunter;
     
     location / {
       try_files $uri $uri/ /index.html;
     }
     
     location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
       expires 1y;
       add_header Cache-Control "public, immutable";
     }
   }
   ```

   **Apache:**
   ```apache
   <VirtualHost *:80>
     DocumentRoot /var/www/abyss-hunter
     
     <Directory /var/www/abyss-hunter>
       Options -MultiViews
       RewriteEngine On
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteRule ^ index.html [QSA,L]
     </Directory>
   </VirtualHost>
   ```

4. **Enable HTTPS**
   ```bash
   # Using Let's Encrypt
   sudo certbot --nginx -d abyss-hunter.com
   ```

---

## PWA Configuration

### Service Worker Setup

Service Worker sudah dikonfigurasi di `public/sw.js` dengan:
- Cache API untuk offline support
- Network-first caching strategy
- Auto cache updates

### Manifest Configuration

File `public/manifest.json` mengatur:
- App name dan description
- Icons (PNG dan maskable formats)
- Theme colors
- Display mode (standalone = fullscreen)
- Screenshots
- Shortcuts

### Testing PWA

#### Di Desktop:
1. Open DevTools → Application tab
2. Sidebar → Service Workers
3. Check "offline" checkbox
4. Reload page - app tetap berfungsi

#### Di Mobile:
1. **Android Chrome:**
   - Menu → "Install app"
   - Atau tunggu prompt di bottom

2. **iOS Safari:**
   - Share → "Add to Home Screen"
   - Buka dari home screen

### PWA Capabilities

✅ **Enabled:**
- Offline browsing (partial)
- Add to home screen
- Standalone mode
- Push notifications ready
- Web app manifest

### Update Strategy

Untuk force update PWA:
```javascript
// Dalam service worker atau app
if (navigator.serviceWorker) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(reg => reg.unregister());
  });
}
```

---

## Environment Variables

Untuk production customization, buat `.env.production`:

```env
VITE_API_URL=https://api.example.com
VITE_GA_ID=UA-XXXXXXXXX-X
VITE_ENVIRONMENT=production
```

Access dalam code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Performance Optimization

### Build Analysis
```bash
npm run build

# Check build size
npx vite-plugin-visualizer -o
```

### Current Optimizations
- ✅ Code minification
- ✅ Tree shaking
- ✅ CSS purging
- ✅ Image optimization ready
- ✅ Lazy loading components ready

### Recommended Optimizations
```javascript
// Code splitting
const Battle = lazy(() => import('./components/Battle'));
const Inventory = lazy(() => import('./components/Inventory'));
```

---

## Troubleshooting

### Issue: npm install fails
```bash
# Clear cache dan retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use
```bash
# Use different port
npm run dev -- --port 3001

# Atau kill process
kill -9 $(lsof -ti:3000)  # macOS/Linux
netstat -ano | findstr :3000  # Windows
```

### Issue: Service Worker not updating
```javascript
// Force hard refresh
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (macOS)

// Atau unregister SW
navigator.serviceWorker.getRegistrations()
  .then(regs => regs.forEach(r => r.unregister()));
```

### Issue: Redux state not persisting
```javascript
// Check localStorage
localStorage.getItem('persist:root')

// Clear dan reload
localStorage.clear()
location.reload()
```

### Issue: Game sluggish on mobile
1. Check performance dengan DevTools → Performance tab
2. Reduce battle speed
3. Disable animations temporarily
4. Check memory usage

---

## Development Workflow

### Recommended Git Flow
```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes, commit
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create Pull Request on GitHub
# After review, merge to main
```

### Code Style
```javascript
// Use consistent formatting
// Install Prettier (optional)
npm install -D prettier

// Format code
npx prettier --write "src/**/*.{js,jsx,css}"
```

---

## Production Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build dengan `npm run preview`
- [ ] Check console untuk errors/warnings
- [ ] Test offline mode (DevTools → offline)
- [ ] Verify PWA install works
- [ ] Test pada mobile device
- [ ] Check Lighthouse score (DevTools)
- [ ] Enable HTTPS on server
- [ ] Setup monitoring/analytics
- [ ] Configure auto-updates

---

## Support & Resources

### Documentation
- Vite: https://vitejs.dev/
- React: https://react.dev
- Redux: https://redux-toolkit.js.org/
- PWA: https://web.dev/progressive-web-apps/

### Debugging Tools
- Redux DevTools: https://github.com/reduxjs/redux-devtools
- React DevTools: https://react-devtools-tutorial.vercel.app/
- Chrome DevTools: Built-in browser tool

### Community
- GitHub Issues
- Stack Overflow (tag: react, redux, vite)

---

## FAQ

**Q: Apakah game bisa dimainkan offline?**
A: Partial - inventory, equipment, shop bisa offline. Combat memerlukan koneksi untuk beberapa fitur.

**Q: Berapa ukuran file?**
A: ~100-150KB (minified), ~200KB dengan SW cache.

**Q: Kompatibel dengan browser apa?**
A: Chrome, Firefox, Safari, Edge (semua modern versions).

**Q: Bisa di-host sendiri?**
A: Ya, deploy ke any static hosting (Vercel, Netlify, GitHub Pages, VPS).

---

Selamat! Abyss Hunter siap untuk development dan deployment! ⚔️✨
