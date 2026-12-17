# Portfolio (Django + Next.js)

Full-stack portfolio built with **Django 5 / DRF** (backend API) and **Next.js App Router, TypeScript, Tailwind CSS, Framer Motion** (frontend). No Docker. Designed to deploy 100% on free tiers.

- **Design**: Neo-brutalist editorial style — paper-and-ink palette with lime (`#c6ff3d`) and orange (`#ff5a1f`) accents, thick black borders, hard offset shadows, uppercase display headings, monospace body text.
- **Hero**: Wave dot-grid canvas reacting to cursor, typing title, tilted polaroid with tape strip, rotating "Open to work" badge, and instant local photo preview button (permanent photo loads from Django Admin).
- **Interactive**: Scrolling skills marquee, stacking sticky featured project cards, custom cursor + card tilt hover, live in-browser **canvas k-NN classifier** (Class A/B, `k` slider, random data, clear, decision boundary), dark/light theme toggle respecting system preference, and contact form with validation + toasts.

## Project Structure
```text
/backend    Django 5 + DRF API (config, portfolio, contact)
/frontend   Next.js App Router + TypeScript + Tailwind + Framer Motion
render.yaml Render Blueprint for the free Python Web Service
```

---

## 1. Run Locally

### Prerequisites
- Python 3.11+
- Node.js 20+

### Backend (SQLite + local `/media`)
```powershell
cd backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py seed_demo
python manage.py createsuperuser
python manage.py runserver
```
- API: `http://localhost:8000/api/` (`health/`, `profile/`, `projects/`, `projects/<slug>/`, `skills/`, `education/`, `contact/`)
- Admin: `http://localhost:8000/admin/` (drag-to-order projects, skills, and education; upload Profile photo)
- Tests: `.\venv\Scripts\python -m pytest -q`

### Frontend
```powershell
cd frontend
npm install
copy .env.example .env.local
npm run dev
```
- Open `http://localhost:3000`
- Lint & build: `npm run lint && npm run build`

---

## 2. Free-Tier Production Deployment

### Step A: Create Neon Postgres (Database)
1. Sign up at [neon.tech](https://neon.tech) (free tier).
2. Create a new project and copy the **PostgreSQL connection string** (`postgresql://user:pass@ep-...neon.tech/neondb?sslmode=require`).

### Step B: Create Cloudinary (Media Storage)
1. Sign up at [cloudinary.com](https://cloudinary.com) (free plan).
2. From the Dashboard, copy your **API Environment variable** (`CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>`).

### Step C: Deploy Backend on Render (Free Web Service)
1. Push this repo to GitHub.
2. In [Render](https://render.com), create a **New Blueprint** (uses `render.yaml`) or a **New Web Service** with:
   - **Root Directory**: `backend`
   - **Build Command**: `./build.sh` (runs `pip install -r requirements.txt`, `collectstatic`, and `migrate`)
   - **Start Command**: `gunicorn config.wsgi`
3. Set these Environment Variables on Render:
   - `SECRET_KEY`: long random string
   - `DEBUG`: `False`
   - `ALLOWED_HOSTS`: `<your-app>.onrender.com`
   - `CORS_ALLOWED_ORIGINS`: `https://<your-vercel-domain>.vercel.app`
   - `CSRF_TRUSTED_ORIGINS`: `https://<your-vercel-domain>.vercel.app`
   - `DATABASE_URL`: your Neon Postgres URL
   - `CLOUDINARY_URL`: your Cloudinary URL
4. Verify `https://<your-app>.onrender.com/api/health/` returns `{"status": "ok"}`.

### Step D: Cold-Start Handling (UptimeRobot)
Render's free tier spins down after inactivity (~50s cold start). To keep it warm:
1. Create a free monitor on [UptimeRobot](https://uptimerobot.com).
2. Set Monitor Type to **HTTP(s)**, URL to `https://<your-app>.onrender.com/api/health/`, and interval to **10 minutes**.

### Step E: Deploy Frontend on Vercel Hobby
1. Import the repo in [Vercel](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. Add Environment Variables:
   - `NEXT_PUBLIC_API_URL`: `https://<your-app>.onrender.com/api`
   - `NEXT_PUBLIC_SITE_URL`: `https://<your-vercel-domain>.vercel.app`
4. Deploy.

### Step F: Connect & Add Your Content
1. Once Vercel gives you the live URL, update `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS` on Render to match your exact Vercel domain.
2. Open Render's **Shell** tab (or run locally against `DATABASE_URL`) to create your admin user and seed demo data:
   ```bash
   python manage.py createsuperuser
   python manage.py seed_demo
   ```
3. Visit `https://<your-app>.onrender.com/admin/`, log in, open **Profile**, and upload your permanent photo (stored on Cloudinary).
