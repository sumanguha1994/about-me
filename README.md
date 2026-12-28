# Suman Guha Neogi — Developer Portfolio

Personal portfolio built with React, showcasing my projects, skills and experience as a full-stack developer.

🔗 **Live:** https://suman-guha-neogi-portfolio.web.app

## ✨ Features

- **Project filter** — filter buttons are generated automatically from project tags
- **Dark mode** — remembers your choice and follows your system setting, with no flash on page load
- **Contact form** — validation with focus on the first invalid field, sends real email through the Web3Forms API, with loading and error states
- **Responsive** — mobile menu and layouts for phone, tablet and desktop
- **Back-to-top button** — appears after scrolling
- **Accessible** — labels, alt text and ARIA attributes

## 🛠️ Tech Stack

- React (Vite)
- JavaScript (ES6+), HTML5, CSS3
- Firebase Hosting
- GitHub Actions (CI/CD)
- Web3Forms API

## 🚀 CI/CD

Every push to `master` builds the site and deploys it to Firebase Hosting automatically through GitHub Actions.
Pull requests only run the build, so broken code never reaches the live site.
Deployment uses a dedicated service account with Hosting-only permissions, stored as a GitHub secret.

## 💻 Run Locally

```bash
git clone https://github.com/sumanguha1994/about-me.git
cd about-me
npm install
npm run dev
```

Open http://localhost:5173

## 📁 Project Structure

```
src/
├── components/   # UI sections (Navbar, Hero, Projects, ContactUs...)
├── data/         # Content: projects, skills, links
├── utils/        # Helpers: form validation, slugify
├── config.js     # App configuration
└── style.css     # Global styles and theme colors
```

## 📬 Contact

- Email: suman.sgn@gmail.com
- GitHub: [sumanguha1994](https://github.com/sumanguha1994)
- LinkedIn: [suman-guha-neogi](https://www.linkedin.com/in/suman-guha-neogi-5407a0146)