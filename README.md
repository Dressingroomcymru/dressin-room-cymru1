# The Dressing Room Cymru — Website

## How to publish your website (step by step)

### Step 1 — Create a GitHub account
1. Go to **github.com**
2. Click "Sign up" and create a free account

### Step 2 — Upload your site to GitHub
1. Once logged in, click the **+** button (top right) → "New repository"
2. Name it: `dressing-room-cymru`
3. Leave it set to **Public**
4. Click "Create repository"
5. On the next page, click **"uploading an existing file"**
6. Drag ALL the files from this zip into the upload area
   (make sure to keep the folder structure — src folder goes in as a folder)
7. Click "Commit changes"

### Step 3 — Publish with Netlify
1. Go to **netlify.com** and sign up free (use "Sign up with GitHub")
2. Click **"Add new site"** → "Import an existing project"
3. Choose **GitHub** and select your `dressing-room-cymru` repository
4. Set Build command: `npm run build`
5. Set Publish directory: `dist`
6. Click **"Deploy site"**
7. Wait ~2 minutes — your site is live! Netlify gives you a free URL like `dressing-room-cymru.netlify.app`

### Step 4 — Add a custom domain (optional, ~£10/year)
1. Buy `dressingroomcymru.co.uk` at **123-reg.co.uk**
2. In Netlify go to Site settings → Domain management → Add custom domain
3. Follow their instructions to connect it

---

## How to make changes to your site

1. Come back to **claude.ai**
2. Tell Claude what you want to change (e.g. "Add a new dress called X, size 12, £45")
3. Claude will give you an updated `App.jsx` file
4. Go to your GitHub repository
5. Click on `src/App.jsx` → click the pencil ✏️ edit icon
6. Replace all the text with the new version Claude gave you
7. Click "Commit changes"
8. Netlify automatically rebuilds and updates your live site within 2 minutes!

---

## Your details in the site
- **WhatsApp:** 07909 525464
- **Email:** hello@dressingroomcymru.co.uk
- **Location:** Crosshands, West Wales

To update these, ask Claude to change them in the code.
