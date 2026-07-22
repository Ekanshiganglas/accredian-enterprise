# Deployment Guide - Accredian Enterprise

## Step 1: Push to GitHub

```bash
cd C:\Users\egang\.gemini\antigravity\scratch\accredian-enterprise

# Initialize git (already done by create-next-app)
git add .
git commit -m "feat: initial Accredian Enterprise clone"

# Create a new repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/accredian-enterprise.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B: Via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repo
4. Click "Deploy" — Vercel auto-detects Next.js!

## Step 3: Environment Variables (Optional)
For production database, add to Vercel dashboard:
- `DATABASE_URL` — Your PostgreSQL connection string
- `SMTP_HOST` — Email notification server

## Local Development
```bash
npm install
npm run dev
# Visit http://localhost:3000
```

## Testing the API
```bash
# Submit a lead
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","company":"Acme Corp"}'

# View all leads
curl http://localhost:3000/api/leads
```
