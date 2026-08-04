# 🗞️ Kishan Kalandoor — Personal Portfolio & Technical Gazette

[![Portfolio Website](https://img.shields.io/badge/Website-kishankalandoor.com-c8372d?style=for-the-badge&logo=google-chrome&logoColor=white)](https://kishankalandoor.com)
[![License](https://img.shields.io/badge/License-MIT-0a0a0a?style=for-the-badge)](LICENSE)
[![Status](https://img.shields.io/badge/Production-Ready-009639?style=for-the-badge)](https://kishankalandoor.com)

Welcome to the official repository of **Kishan Kalandoor's** personal portfolio website and technical publication engine, **The Engineer Gazette**. 

This web application combines modern glassmorphic UI aesthetics, bespoke micro-interactions, and a vintage editorial newspaper design system to showcase full-stack engineering projects, 6x peer-reviewed IEEE research publications, and comprehensive DevOps operational manuals.

---

## 🌟 Key Highlights & Features

- **The Engineer Gazette Aesthetic**: A custom-crafted editorial newspaper theme featuring serif typography (`Playfair Display`), monospace code fonts (`Fira Code`), dynamic multi-column layouts, pull quotes, and authentic press mastheads.
- **Custom Interactive Cursor Engine**: Custom dual-cursor follower system featuring Hollow Knight Hornet & Needle Sword and context-aware Dictator Mbappe Meme interactive hover states.
- **6 Detailed DevOps Technical Manuals & Case Studies**: Deep-dive operational articles complete with high-resolution screenshots, code snippets, copy buttons, and zoomable lightbox modals.
- **6x Published Research Showcase**: Academic research portfolio covering Agentic AI, Federated Learning (PyTorch/Flower), Explainable AI (SHAP), and Kannada Natural Language Processing (NLP).
- **Interactive "Book a Call" Calendar**: Custom-built interactive scheduling modal allowing recruiters and team leads to seamlessly book strategic calls.
- **100% Responsive Architecture**: Fluid CSS layout adapted seamlessly across mobile phones, tablets, laptops, and ultra-wide monitors.
- **Enterprise SEO & Knowledge Graph Integration**: Built-in JSON-LD Structured Data (`Person` and `WebSite` schemas), canonical tags, Open Graph cards, and Twitter meta previews for maximum search engine visibility.

---

## 📂 Repository Architecture & Structure

```
portfolio/
├── index.html                 # Main landing page & overall portfolio hub
├── terraform.html             # Terraform IaC & AWS Cloud Modernization Guide
├── nginx.html                 # Nginx Reverse Proxy & Node.js Deployment Guide
├── dockerdemo.html            # Docker Compose & Nginx Full-Stack Orchestration Guide
├── gitlab.html                # GitLab CI/CD Pipeline & EC2 Automated Deployment Guide
├── Sonarqube.html             # SonarQube Continuous Code Quality Inspection Guide
├── wiregaurd.html             # WireGuard Point-to-Point Encrypted VPN Mesh Guide
│
├── css/
│   └── portfolio.css          # Core design system, variables, typography, keyframes & responsive rules
│
├── javascript/
│   └── portfolio.js           # Custom cursor follower, scroll reveal animations, burger menu & modals
│
├── images/                    # Screenshot assets, figures, brand logos & media
│   ├── terraform/             # 21 step-by-step Terraform IaC figures
│   ├── nodeapp/               # 29 Node.js & Nginx deployment figures + architecture diagram (ngin_blog.png)
│   ├── dockerdemo/            # 11 Docker Compose orchestration figures
│   ├── gitlab/                # 14 GitLab CI/CD pipeline figures
│   ├── sonarqube/             # 18 SonarQube code quality figures
│   ├── wireguard/             # WireGuard VPN mesh network figures
│   └── logos/                 # Custom brand SVGs (Docker, Nginx, Terraform, GitLab, SonarQube, WireGuard)
│
├── pointer/                   # Custom cursor sprite assets
├── profile.jpg                # Author profile photograph
├── logo-transparent.png       # Header navigation brand logo
├── logo-white.png             # Mobile menu brand logo
├── sitemap.xml                # Search Engine Indexing Sitemap
├── robots.txt                 # Search Engine Crawler Guidance
└── wrangler.jsonc             # Cloudflare Pages deployment configuration
```

---

## 📰 Blog & Technical Gazette Manuals

The portfolio features 6 comprehensive, production-grade technical articles:

| # | Guide / Article | Category | Key Technologies | Link |
|---|-----------------|----------|------------------|------|
| **01** | **SonarQube Setup Guide** | DevOps & CI/CD | SonarQube, Docker, AWS EC2, PostgreSQL, Kernel Tuning | [Read Guide](file:///Users/apple/Desktop/portfolio/Sonarqube.html) |
| **02** | **WireGuard VPN Mesh** | Networking & Security | WireGuard, VPN, Public Key Auth, Linux Routing | [Read Guide](file:///Users/apple/Desktop/portfolio/wiregaurd.html) |
| **03** | **Docker Compose & Nginx** | Container Orchestration | Docker Compose, Nginx, React Vite, Node.js, MySQL | [Read Guide](file:///Users/apple/Desktop/portfolio/dockerdemo.html) |
| **04** | **GitLab CI/CD & EC2** | CI/CD Pipelines | GitLab CI/CD, DinD, Pytest, SSH Automated Deploy | [Read Guide](file:///Users/apple/Desktop/portfolio/gitlab.html) |
| **05** | **Terraform IaC Guide** | Infrastructure as Code | Terraform, AWS IAM, AWS VPC, HCL, EC2 Auto-Provisioning | [Read Guide](file:///Users/apple/Desktop/portfolio/terraform.html) |
| **06** | **Nginx & Node.js EC2** | Reverse Proxy & Deployment | Nginx, Node.js, Docker Compose, AWS SSM, Port 80 Routing | [Read Guide](file:///Users/apple/Desktop/portfolio/nginx.html) |

---

## 🚀 Technical Case Studies Included

### 1. Cloud Infrastructure Modernization (`terraform.html`)
- **Problem Statement**: Manual, error-prone cloud resource allocation, static infrastructure bottlenecks, and lack of environment isolation.
- **Solution**: Infrastructure as Code (IaC) via HashiCorp Terraform, zero-trust AWS VPC subnets, ECS container auto-scaling, AWS Cloud Map service discovery, and MongoDB Atlas environment isolation.
- **Hands-On Guide**: 5-step operational manual (IAM access keys, AWS CLI config, HCL `main.tf` specs, `init`/`plan`/`apply` lifecycle, and AWS EC2 console validation).

### 2. Nginx Reverse Proxy & Node.js Deployment (`nginx.html`)
- **Problem Statement**: Direct exposure of backend port 3000 to public internet, lack of reverse proxy routing, manual deployment overhead, and firewall lockouts.
- **Solution**: Containerized Node.js application backend, Nginx reverse proxy listening on port 80, multi-container orchestration with Docker Compose, and AWS SSM Session Manager troubleshooting.
- **Hands-On Guide**: 6-step operational walkthrough complete with `nginx.conf`, `docker-compose.yml`, UFW firewall recovery, and full architecture flow diagram (`ngin_blog.png`).

---

## 💻 Tech Stack & Design System

- **Frontend Core**: Vanilla HTML5, Modern CSS3 (Variables, Flexbox, CSS Grid), ES6+ JavaScript.
- **Typography**: Google Fonts — `Playfair Display` (Headlines & Gazette Masthead), `Space Grotesk` (UI Body & Navigation), `Fira Code` (Monospace Code Snippets).
- **Design System**: Tailored HSL color palette (`#f5f0e8` vintage paper, `#0a0a0a` rich ink, `#c8372d` accent red, `#844fba` terraform purple, `#009639` nginx green).
- **Interactive UI Components**: Custom Glassmorphic Navigation, Cursor Followers, Accordions, Animated Marquee Ticker, Lightbox Modals, Clipboard Copy Handlers.

---

## ⚙️ Local Development & Quick Start

Because the repository is built with vanilla web technologies, no heavy Node compilation steps are required to preview the site locally.

### Option 1: Python Built-In HTTP Server (Recommended)
```bash
# Clone the repository
git clone https://github.com/KishanKalandoor/portfolio.git

# Navigate into the project directory
cd portfolio

# Launch local HTTP server on port 8080
python3 -m http.server 8080
```
Open your browser and navigate to `http://localhost:8080`.

### Option 2: VS Code Live Server
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Click **"Go Live"** in the bottom status bar.

---

## 🌐 Deployment

The project is optimized for instant zero-config deployment on Cloudflare Pages, Vercel, Netlify, or AWS S3 + CloudFront:

```bash
# Cloudflare Pages deployment via Wrangler CLI
npx wrangler pages deploy ./ --project-name=kishankalandoor-portfolio
```

---

## 👤 Author & Contact

**Kishan Kalandoor**  
*Software Engineer, Technical Strategist, & Research Author*  
- **Website**: [kishankalandoor.com](https://kishankalandoor.com)  
- **LinkedIn**: [linkedin.com/in/KishanKalandoor](https://linkedin.com/in/KishanKalandoor)  
- **GitHub**: [github.com/KishanKalandoor](https://github.com/KishanKalandoor)  
- **Email**: [gmail@kishankalandoor.com](mailto:gmail@kishankalandoor.com)  

---

## 📄 License

This repository is licensed under the [MIT License](LICENSE). Feel free to use this codebase as inspiration for building your own personal portfolio or technical blog!
