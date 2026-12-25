export const projects = [
  {
    id: 'bbd-college-papers',
    name: 'BBD College Papers',
    subtitle: 'Student resource platform',
    summary: 'A student resource hub with 1,200+ previous year papers across 18+ branches, alongside notes, roadmaps, blogs, and campus tools.',
    description: 'Built a centralized platform to make academic resources easier for BBDU students to find. The interface organizes papers and notes alongside roadmaps, blogs, official university links, holidays, a mess menu, and analytics tools.',
    highlights: [
      'Collected and organized 1,200+ previous year papers for 18+ branches.',
      'Structured navigation for papers, notes, roadmaps, blogs, and official university links.',
      'Added student resource modules for holidays, mess menu, and analytics tools.',
    ],
    technologies: ['React.js', 'Tailwind CSS', 'JavaScript', 'Supabase'],
    repository: 'https://github.com/Tanay2920003/BBD-COLLEGEPAPERS-STUDIO',
    demo: 'https://bbd-collegepapers-studio.vercel.app/',
    mark: 'BP',
    tone: 'mint',
  },
  {
    id: 'eventify',
    name: 'Eventify',
    subtitle: 'Event discovery and ticket booking',
    summary: 'A full-stack event platform with attendee and organizer roles, QR ticket checks, analytics, and seat-safe bookings.',
    description: 'Developed an event discovery and ticket booking platform for attendees and organizers. The project includes event creation, booking, QR-based ticket verification, organizer analytics, attendee tracking, and seat availability management.',
    highlights: [
      'Implemented attendee and organizer roles with JWT-based authentication and role-based access control.',
      'Built event creation, ticket booking, QR verification, and an organizer dashboard.',
      'Used atomic booking logic to prevent seat overselling; integrated ImageKit CDN and email notifications.',
    ],
    technologies: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'ImageKit', 'JWT'],
    repository: 'https://github.com/priyanshu-p7/Eventify',
    demo: 'https://eventify.priyanshuz.in/',
    mark: 'EV',
    tone: 'lavender',
  },
  {
    id: 'ai-resume-analyser',
    name: 'AI-Powered Resume Analyser',
    subtitle: 'Resume feedback with AI',
    summary: 'A serverless resume review tool with ATS scoring, drag-and-drop uploads, and feedback on content and skills.',
    description: 'Created a serverless platform that reviews resumes for ATS compatibility and improvement areas. The dashboard supports resume uploads and returns feedback about content quality, writing tone, skill relevance, and missing sections.',
    highlights: [
      'Built a responsive dashboard with drag-and-drop resume uploads and AI-driven feedback.',
      'Added scoring for content quality, writing tone, skill relevance, and missing sections.',
      'Used Puter.js for authentication, cloud storage, and AI orchestration without a custom backend.',
    ],
    technologies: ['React', 'TypeScript', 'React Router v7', 'Tailwind CSS', 'Zustand', 'Puter.js'],
    repository: 'https://github.com/priyanshu-p7/AI-Powered-Resume-Analyzer',
    mark: 'AI',
    tone: 'sand',
  },
]

// Add projects here. Project pages are routed by `id` in src/App.jsx.
