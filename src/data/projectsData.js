import desiTadkaImg from '../assets/images/projects/desi-tadka.png';
import faceDetectionImg from '../assets/images/projects/face-detection.jpg';
import hiddenEyeImg from '../assets/images/projects/hidden-eye.png';
import passwordGenImg from '../assets/images/projects/password-generator.png';
import portfolioImg from '../assets/images/projects/portfolio.png';

export const projectsData = [
    
 {
     id: 1,
  title: "FACE DETECTION SYSTEM",
  year: "2023",
    description: "Developed a real-time face detection system using OpenCV and Python. Implemented Haar Cascade classifiers for detecting faces in images and video streams. Built as a college project to demonstrate computer vision fundamentals and practical OpenCV integration. Utilized AI/ML concepts and OpenCV's pre-trained cascade classifier for accurate facial recognition.",
    technologies: ["Computer Vision", "Python", "OpenCV", "AI/ML"],
    tools: ["OpenCV", "Python", "Haar Cascade", "Webcam"],
    category: "AI/ML",
   image:faceDetectionImg,
   github: "https://github.com/karanvaja/Face-Detection.git",
  //  Live: ,
   features: [
      "Real-time face detection using webcam with OpenCV library",
      "Haar Cascade classifier for accurate facial recognition",
      "Live video feed with highlighted face regions using bounding boxes",
      "AI-powered detection using pre-trained machine learning models"
    ],
  
},
 // 2nd project
 {
     id: 2,
    title: "HIDDEN EYE - Steganography Detection Tool",
   company: "VRsecurity Labs",
    year: "2026",
    description: "Developed a Python-based tool for detecting and analysing hidden data in image files. Designed a dark-themed GUI with keyboard shortcuts to improve usability during security analysis. Implemented a controlled lab module using custom and predefined wordlists for steghide-related CTF and security-audit exercises.",
    technologies: ["Steganography", "Python", "Security Analysis", "CTF"],
    tools: ["Python", "Steghide", "PIL", "Tkinter"],
    category: "Security Tools",
   image:hiddenEyeImg,
   github: "https://github.com/karanvaja/-Hidden-Eye-.git",  
  //  Live:,
   features: [
      "Python-based steganography detection and analysis",
      "Dark-themed GUI with keyboard shortcuts for security analysis",
      "Custom and predefined wordlist support for steghide CTF exercises"
    ],

   },

      // 3rd project
       {
     id: 3,
  title: "V.K. PASSWORD GENERATOR PRO+",
  company: "VRsecurity Labs",
    year: "2026",
    description: "Developed a Python-based password generation and security utility with multiple password-generation approaches. Implemented secure credential storage using the Python cryptography library and Fernet encryption. Built a password-strength analyzer that checks entropy, common patterns, sequential characters, and character diversity. Added practical security recommendations to help users create stronger passwords.",
    technologies: ["Password Security", "Cryptography", "Python", "Fernet Encryption"],
    tools: ["Python", "Cryptography", "Fernet", "Tkinter"],
    category: "Security Tools",
   image:passwordGenImg,
   github: "https://github.com/karanvaja/Password-Generator-Pro.git",  
  //  Live: ,
  features: [
      "Multiple password generation algorithms for varied security needs",
      "Fernet encryption for secure credential storage and management",
      "Password strength analyzer with entropy and pattern detection",
      "User-friendly security recommendations for stronger passwords"
    ],

},
   {
     id: 4,
  title: "Desi Tadka Restaurant",
  company: "Freelance",
  year: "2025",
  description: "A modern, fully responsive restaurant website designed to provide an immersive online dining experience. The platform allows customers to explore a dynamic menu, make online table reservations, and connect with the restaurant through an integrated contact form. Built with a focus on user experience, performance, and visual appeal, this project demonstrates expertise in front-end development and modern web technologies.",
  technologies:[ "React", "Bootstrap", "JavaScript", "CSS3", "HTML5" ],
  tools: ["React", "Bootstrap", "EmailJS", "AOS"],
   category: "Web Development",
   image: desiTadkaImg,
  github:"https://github.com/karanvaja/Restaurant-website-.git",
  live:"https://desitadkarestaurant.netlify.app/",
  programmingLanguages: ["JavaScript", "CSS3", "HTML5"],
  frameworks: ["React", "Bootstrap"],
  libraries: ["EmailJS", "AOS"],
  features: [
     "Fully responsive design that works seamlessly on all devices (mobile, tablet, desktop)",
    "Dynamic menu with category-based filtering (Starters, Main Course, Desserts, Beverages)",
    "Online table booking system with date, time, and guest selection",
    "EmailJS contact form for direct customer inquiries",
    "AOS (Animate On Scroll) animations for smooth, interactive user experience",
    "Modern, clean UI with restaurant-themed color scheme",
    "Interactive navigation with smooth scrolling",
    "Fast loading and optimized performance"
  ],
  
},
     {
     id: 5,
  title: "Cybersecurity Portfolio Website",
   company: "Personal Project",
  year: "2026",
  description: "A modern, responsive cybersecurity portfolio website built with React.js. Features a dark theme with cyber/neon aesthetic, matrix rain animation, glitch text effects, and interactive components. Designed to showcase cybersecurity skills, projects, certifications, and professional services in an engaging and visually striking manner.",
  technologies: ["React.js", "CSS3", "JavaScript", "Framer Motion", "React Scroll", "Font Awesome"],
    tools: ["React", "Framer Motion", "React Scroll", "Font Awesome", "Git", "VS Code"],
    category: "Web Development",
   image: portfolioImg,
   github :"https://github.com/karanvaja/vaja-karan-portfolio.git",
  // live:"https://desitadkarestaurant.netlify.app/",
   programmingLanguages: ["JavaScript", "CSS3", "HTML5"],
    frameworks: ["React.js", "Framer Motion"],
    libraries: ["React Scroll", "Font Awesome", "React Icons"],
    deployment: "Netlify / Vercel / GitHub Pages" ,
    features: [
      "Dark theme with cyber/neon aesthetic (#2affb6 accent color)",
      "Responsive design for all devices (mobile, tablet, desktop)",
      "Smooth scroll navigation with active section highlighting",
      // "Interactive project cards with hover effects",
      "Category filtering for projects (AI/ML, Web Development, Security Tools)",
      "Contact form with direct email integration",
      "WhatsApp booking integration",
      "Animated skill cards",
      "Certification showcase with verification badges",
      "Experience timeline with internship highlights"
    ],
    
  
},
];
// Get unique categories for filter buttons
export const getAllCategories = () => {
  const categories = new Set();
  projectsData.forEach(project => {
    if (project.category) {
      categories.add(project.category);
    }
  });
  return Array.from(categories);
};

// Get projects by category
export const getProjectsByCategory = (category) => {
  if (category === 'All') return projectsData;
  return projectsData.filter(project => project.category === category);
};
// Get projects by multiple categories
export const getProjectsByCategories = (categories) => {
  if (categories.includes('All')) return projectsData;
  return projectsData.filter(project => categories.includes(project.category));
};
