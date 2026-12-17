export const projects = [
  {
    id: 'lms', title: 'Full LMS System', category: 'Full Stack',
    description: 'A learning platform with role-based dashboards and a course marketplace.',
    problem: 'Training teams need one place to publish courses, manage learners and handle payments.',
    solution: 'A role-based learning management system with course workflows and connected payments.',
    features: ['Student, trainer and admin roles', 'Course creation and enrollment', 'Dashboards and progress tracking', 'Stripe Connect marketplace flow'],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85',
    demo: 'https://lms-system-7eb8.vercel.app/', github: 'https://github.com/sfaiqalirizwe/LMS-SYSTEM'
  },
  {
    id: 'Ai-Chatbot', title: 'Ai-Chatbot App', category: 'Full Stack',
    description: 'An AI-powered chatbot application that allows users to interact with an intelligent AI assistant and receive real-time AI-generated responses.',
    problem: 'Users need a simple and intelligent way to interact with AI and get answers to their questions.',
    solution: 'Built a full-stack AI chatbot by integrating an AI API with a React frontend and Node.js backend.',
    features: ['AI-powered real-time conversations','AI API integration','User registration and login','Secure authentication','REST API integration','Responsive chatbot interface'],
    stack: [  'React','JavaScript','Node.js','Express.js','MongoDB','Mongoose','JWT','Groq API'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&q=85',
    demo: 'https://ai-chatbot-2quz.vercel.app/', github: 'https://github.com/sfaiqalirizwe/Ai-chatbot'
  },
  {
    id: 'banking-api', title: 'Banking System API', category: 'API',
    description: 'A REST API foundation for account management and authenticated banking workflows.',
    problem: 'Financial workflows require clear API boundaries and protected user operations.',
    solution: 'An Express API with authentication, account resources and MongoDB persistence.',
    features: ['JWT authentication', 'Account creation flow', 'Protected routes', 'MongoDB data models'],
    stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Postman'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&q=85',
    demo: 'https://banking-system-api.vercel.app/', github: 'https://github.com/sfaiqalirizwe/Banking-system-api'
  },
  {
    id: 'muscle-flex', title: 'Muscle Flex Website', category: 'React',
    description: 'A modern fitness website concept with clear sections and strong calls to action.',
    problem: 'Local businesses need a professional digital presence that explains their offer.',
    solution: 'A responsive marketing site with a bold visual system and clear conversion path.',
    features: ['Responsive landing page', 'Service presentation', 'Contact call to action', 'Mobile-friendly layout'],
    stack: ['React', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=85',
    demo: 'https://muscle-flex.netlify.app/', github: 'https://github.com/sfaiqalirizwe/muscle-flex'
  }
]

export const testimonials = [
  { name: 'Client feedback', role: 'Sample placeholder', quote: 'Add a real client review here after completing a project together.', initials: 'CF' },
  { name: 'Project partner', role: 'Sample placeholder', quote: 'Replace this card with verified feedback and permission from your client.', initials: 'PP' },
  { name: 'Development team', role: 'Sample placeholder', quote: 'Use genuine testimonials only. Clear proof builds stronger trust.', initials: 'DT' }
]

export const posts = [
  { title: 'How I structure a Node.js REST API', date: 'Coming soon', category: 'Backend', excerpt: 'A practical look at routes, controllers, models and middleware.' },
  { title: 'JWT authentication with HTTP-only cookies', date: 'Coming soon', category: 'Security', excerpt: 'A safer session pattern for modern web applications.' },
  { title: 'From UI to database: building an LMS', date: 'Coming soon', category: 'Case Study', excerpt: 'Breaking a full-stack product into clear implementation layers.' }
]
