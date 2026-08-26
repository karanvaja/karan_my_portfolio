# 🛡️ Vaja Karan - Cybersecurity Portfolio

<div align="center">

![Portfolio Banner](https://6a8d4a67aeeb5e92d6b65c91.imgix.net/sandbox/portfolio.jpg)

**A modern, responsive cybersecurity portfolio website built with React.js**

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.12.18-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [Customization](#customization)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Contact](#contact)
- [License](#license)

---

## 🎯 Overview

A modern, responsive cybersecurity portfolio website built with **React.js**. Features a dark theme with cyber/neon aesthetic, matrix rain animation, glitch text effects, and interactive components. Designed to showcase cybersecurity skills, projects, certifications, and professional services in an engaging and visually striking manner.

### 🚀 Live Demo

👉 **[View Live Portfolio](https://yourusername.github.io/portfolio)**

---

## ✨ Features

### 🎨 Design & Animations

| Feature | Description |
|---------|-------------|
| **Dark Theme** | Cyber/neon aesthetic with #2affb6 accent color |
| **Matrix Rain Animation** | Animated background on hero section |
| **Glitch Text Effects** | Dynamic text animations for headings |
| **Smooth Scroll** | Navigation with active section highlighting |
| **Animated Cards** | Hover effects on skill and project cards |
| **Responsive Design** | Optimized for mobile, tablet, and desktop |

### 📄 Sections

| Section | Content |
|---------|---------|
| **Hero** | Introduction with animated text and stats |
| **About** | Personal introduction with education and highlights |
| **Skills** | Technical skills with icons |
| **Projects** | Filterable project cards with images and details |
| **Certifications** | Industry certifications with verification badges |
| **Experience** | Professional timeline with internship highlights |
| **Services** | Service offerings with descriptions |
| **Contact** | Email and WhatsApp integration |

### 🔧 Functionality

| Feature | Description |
|---------|-------------|
| **Project Filtering** | Filter by All, AI/ML, Web Development, Security Tools |
| **Resume Download** | One-click PDF download |
| **Email Integration** | Direct email via mailto |
| **WhatsApp Booking** | Direct WhatsApp chat |
| **GitHub Links** | Project repository links |
| **Live Demo** | Project demo links |

---

## 🛠️ Technologies Used

### Frontend

| Technology | Version | Description |
|------------|---------|-------------|
| **React.js** | 18.2.0 | UI library |
| **JavaScript** | ES6+ | Programming language |
| **CSS3** | - | Custom styling |
| **HTML5** | - | Markup language |

### Libraries & Tools

| Library | Version | Purpose |
|---------|---------|---------|
| **Framer Motion** | 10.12.18 | Animations |
| **React Scroll** | 1.8.9 | Smooth scrolling |
| **React Icons** | 4.10.1 | Icons |
| **Font Awesome** | 6.5.1 | Additional icons |

### Development Tools

| Tool | Purpose |
|------|---------|
| **Git** | Version control |
| **VS Code** | Code editor |
| **npm** | Package manager |

---

## 📁 Project Structure
vaja-karan-portfolio/
│
├── public/
│ ├── index.html # Main HTML file
│ ├── favicon.ico # Favicon
│ └── resume.pdf # Resume for download
│
├── src/
│ ├── assets/
│ │ └── images/
│ │ ├── profile.jpg # Profile photo
│ │ └── projects/ # Project images
│ │ ├── face-detection.jpg
│ │ ├── desi-tadka.png
│ │ ├── hidden-eye.png
│ │ └── ...
│ │
│ ├── components/
│ │ ├── layout/
│ │ │ ├── Layout.jsx # Main layout wrapper
│ │ │ ├── Navbar.jsx # Navigation bar
│ │ │ └── Footer.jsx # Footer component
│ │ │
│ │ ├── sections/
│ │ │ ├── Hero.jsx # Hero section
│ │ │ ├── About.jsx # About section
│ │ │ ├── Skills.jsx # Skills section
│ │ │ ├── Projects.jsx # Projects section
│ │ │ ├── Certifications.jsx
│ │ │ ├── Experience.jsx
│ │ │ ├── Services.jsx
│ │ │ └── Contact.jsx
│ │ │
│ │ └── common/
│ │ ├── Button.jsx # Reusable button
│ │ ├── SectionTitle.jsx
│ │ ├── SkillCard.jsx
│ │ ├── ProjectCard.jsx
│ │ ├── CertCard.jsx
│ │ └── StatItem.jsx
│ │
│ ├── data/
│ │ ├── skillsData.js
│ │ ├── projectsData.js
│ │ ├── certificationsData.js
│ │ ├── experienceData.js
│ │ ├── servicesData.js
│ │ └── statsData.js
│ │
│ ├── styles/
│ │ ├── globals.css # Global styles
│ │ ├── animations.css # Animations & component styles
│ │ └── theme.css # CSS variables
│ │
│ ├── hooks/
│ │ ├── useScrollAnimation.js
│ │ └── useTypingEffect.js
│ │
│ ├── App.jsx # Main App component
│ ├── App.css # App styles
│ ├── index.js # Entry point
│ └── index.css # Global reset
│
├── package.json # Dependencies
├── package-lock.json # Lock file
├── .gitignore # Git ignore
├── README.md # Documentation
└── tailwind.config.js # Tailwind config (optional)


---

## 🚀 Installation & Setup

### Prerequisites

| Requirement | Version |
|-------------|---------|
| **Node.js** | v14.0.0 or higher |
| **npm** | v6.0.0 or higher |

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/vaja-karan-portfolio.git
   cd vaja-karan-portfolio
   Install dependencies

bash
npm install
Start development server

bash
npm start
Open in browser

text
http://localhost:3000
Build for Production
bash
npm run build


📞 Contact
Connect with Me
Platform	Link
Email	vajakaran95@gmail.com
Phone	+91 9724427396
WhatsApp +91 9724427396

📄 License
MIT License




