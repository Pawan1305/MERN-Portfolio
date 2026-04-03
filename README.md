# Pawan — Full Stack Developer Portfolio

A premium, responsive portfolio website built with the **MERN stack** to showcase skills, experience, and projects to recruiters.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, CSS3 (custom design system), React Icons |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Email | Nodemailer (Gmail) |
| Security | Helmet, express-rate-limit, express-validator, CORS |

---

## Features

- Animated particle canvas hero with typewriter role effect
- Scroll-reveal animations throughout all sections
- Sticky navbar with active section tracking & mobile hamburger menu
- Animated experience timeline
- Filterable projects grid with live demo links
- Contact form → Express API → email + MongoDB storage
- Rate limiting, input validation, and security headers

---

## Project Structure

```
portfolio/
├── package.json          # root runner (concurrently)
├── client/               # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── index.js
│       ├── index.css             # full design system
│       ├── data/
│       │   └── portfolioData.js  # all resume data (edit here)
│       ├── hooks/
│       │   └── useScrollReveal.js
│       └── components/
│           ├── Navbar.js
│           ├── Hero.js
│           ├── About.js
│           ├── Skills.js
│           ├── Experience.js
│           ├── Projects.js
│           ├── Education.js
│           ├── Certifications.js
│           ├── Contact.js
│           └── Footer.js
└── server/               # Express backend
    ├── server.js
    ├── .env.example
    ├── routes/
    │   └── contact.js
    └── models/
        └── Message.js
```

---

## Getting Started

### 1. Clone & install

```bash
git clone https://github.com/Pawan1305/portfolio.git
cd portfolio
npm run install-all
```

### 2. Configure environment

```bash
cp server/.env.example server/.env
```

Edit `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
CLIENT_URL=http://localhost:3000
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-gmail-app-password     # https://myaccount.google.com/apppasswords
RECIPIENT_EMAIL=pawan.punnu.k@gmail.com
```

> **Note:** MongoDB and email are optional. The contact form still works without them — it will skip saving/sending and return an error only if both are unconfigured.

### 3. Run in development

```bash
npm run dev          # starts both server (port 5000) and client (port 3000)
```

Or run separately:

```bash
npm run server       # Express on :5000
npm run client       # React on :3000
```

### 4. Production build

```bash
cd client && npm run build
```

Serve the `client/build` folder with any static host (Netlify, Vercel, GitHub Pages) and deploy the server to Railway, Render, or any Node.js host.

---

## Customization

All personal data lives in one file — **`client/src/data/portfolioData.js`**.  
Update `personalInfo`, `skills`, `experiences`, `projects`, `education`, and `certifications` there and the entire site updates automatically.

---

## Deployment

| Service | What to deploy |
|---|---|
| **Netlify / Vercel** | `client/` (set build command: `npm run build`, publish dir: `build`) |
| **Railway / Render** | `server/` (set start command: `node server.js`) |
| **MongoDB Atlas** | Replace `MONGODB_URI` with your Atlas connection string |

Set `CLIENT_URL` in your server environment to your deployed frontend URL to restrict CORS in production.

---

## License

MIT © Pawan
