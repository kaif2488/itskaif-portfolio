export const profile = {
  name: 'Kaaf Siddique',
  email: 'kaifsiddique2488@gmail.com',
  github: 'https://github.com/kaif2488',
  linkedin: 'https://www.linkedin.com/in/kaaf-siddique-209577259',
  resume: '/Kaaf_Siddique_Resume.pdf',
}

export const projects = [
  {
    number: '01',
    title: 'Jan Samman Seva Samiti',
    category: 'Featured · Client website',
    summary: 'A responsive, multi-page website for an NGO, with an integrated donation flow and a production deployment managed from start to finish.',
    highlights: ['Built the React website with Razorpay donation integration.', 'Owned client communication, domain configuration, and hosting.'],
    stack: ['React', 'Razorpay', 'Responsive design', 'Deployment'],
    live: 'https://jansammansevasamiti.site',
  },
  {
    number: '02',
    title: 'Inventory Management System',
    category: 'Backend · Personal project',
    summary: 'REST APIs for managing products, searching inventory, and keeping stock data organized in MySQL.',
    highlights: ['Product CRUD and search with SQL queries.', 'Validated SKUs, pricing, stock, and low-stock thresholds; tested APIs with Postman.'],
    stack: ['Node.js', 'Express', 'MySQL', 'Postman'],
    github: 'https://github.com/kaif2488/Inventory-Management-System',
  },
  {
    number: '03',
    title: 'Bullzy Realty',
    category: 'Frontend · Freelance project',
    summary: 'A real estate listing application, taking a client’s website from UI/UX design through production deployment.',
    highlights: ['Dynamic property galleries and image carousels.', 'Page navigation with React Router in a React and Vite SPA.'],
    stack: ['React', 'Vite', 'React Router', 'CSS'],
  },
  {
    number: '04',
    title: 'Expense Tracker API',
    category: 'Backend · Personal project',
    summary: 'A RESTful backend to create, retrieve, and delete financial transactions, with filtering and sorting.',
    highlights: ['Request validation and MySQL database operations.', 'Database connectivity configured through environment variables.'],
    stack: ['Node.js', 'Express', 'MySQL', 'REST APIs'],
    github: 'https://github.com/kaif2488/ExpenseTracker',
  },
]

export const experience = [
  {
    dates: '2026',
    title: 'Independent Web Developer',
    company: 'Jan Samman Seva Samiti',
    type: 'Client project',
    location: 'NGO',
    details: ['Developed and deployed a responsive, multi-page React website with Razorpay donation integration.', 'Managed requirements, client communication, development, domain configuration, and production hosting independently.'],
    stack: ['React', 'Razorpay', 'Production deployment'],
  },
  {
    dates: 'Jan – Jun 2026',
    title: 'Freelance Web Developer',
    company: 'Bullzy Realty',
    type: 'Freelance',
    location: 'Real estate',
    details: ['Built a real estate listing SPA with dynamic property galleries, image carousels, and React Router navigation.', 'Managed the project from UI/UX design through development and production deployment.'],
    stack: ['React', 'Vite', 'React Router'],
  },
  {
    dates: 'Aug – Nov 2025',
    title: 'Full-Stack Web Developer Intern',
    company: 'Headstart',
    type: 'Internship',
    location: 'Mumbai',
    details: ['Contributed features and UI improvements to a production Chrome extension using React and TypeScript, collaborating through pull requests and code reviews.', 'Implemented automated pull request build checks with GitHub Actions and a version-aware update notification feature.', 'Contributed tagging functionality to organize saved browser tabs and sessions.'],
    stack: ['React', 'TypeScript', 'GitHub Actions', 'Git'],
  },
]

export const skills = [
  { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML', 'CSS', 'Tailwind CSS', 'React Router', 'Vite', 'Bootstrap'] },
  { label: 'Backend & databases', items: ['Node.js', 'Express.js', 'REST APIs', 'MySQL', 'SQL'] },
  { label: 'Tools & workflow', items: ['Git', 'GitHub', 'GitHub Actions', 'Postman', 'CI/CD', 'npm', 'Debugging'] },
]

export const education = [
  { degree: 'Master of Computer Applications', school: 'KES College, Mumbai University', dates: 'Pursuing' },
  { degree: 'Bachelor of Computer Applications', school: 'Atharva Institute of Information Technology', dates: '2022 – 2025' },
]
