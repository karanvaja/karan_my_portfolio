export const experienceData = [
  {
    id: 1,
    position: "MERN Stack Web Developer (Internship)",
    company: "Depple Soft Tech",
    location: "Himatnagar, Ahmedabad",
    period: "2025 - 11 Month",
    description: "Completed a one-month intensive internship as a MERN Stack Web Developer. Gained hands-on experience in full-stack web development using modern technologies and best practices.",
    responsibilities: [
      "Developed full-stack web applications using MongoDB, Express.js, React.js, and Node.js",
      "Built responsive user interfaces using HTML, Bootstrap, CSS, and JavaScript",
      "Created RESTful APIs and integrated frontend with backend services",
      "Implemented database schemas and queries using MongoDB",
      "Worked with Express.js to build server-side applications and middleware",
      "Collaborated with team members on real-world projects",
      "Learned industry-standard development practices and workflows"
    ],
    skills: ["HTML", "Bootstrap", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"]
  }
];

// Get experience by company
export const getExperienceByCompany = (company) => {
  return experienceData.filter(exp => exp.company === company);
};

// Get total experience in years
export const getTotalExperience = () => {
  const years = new Set();
  experienceData.forEach(exp => {
    const startYear = parseInt(exp.period.split('-')[0]);
    if (!isNaN(startYear)) {
      years.add(startYear);
    }
  });
  return years.size;
};

// Get all locations
export const getAllLocations = () => {
  const locations = new Set();
  experienceData.forEach(exp => {
    if (exp.location) {
      const locs = exp.location.split(',').map(l => l.trim());
      locs.forEach(l => locations.add(l));
    }
  });
  return Array.from(locations);
};