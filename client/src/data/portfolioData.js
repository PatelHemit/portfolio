
import { FaReact, FaNodeJs, FaPython, FaDocker, FaHtml5, FaCss3Alt, FaJava, FaDatabase, FaCode } from 'react-icons/fa';
import { SiTypescript, SiMongodb, SiGraphql, SiNextdotjs, SiDotnet, SiPostgresql } from 'react-icons/si';

export const portfolioData = {
  hero: {
    name: "Patel Hemit",
    titles: ["Full Stack Developer", "Java Developer", "Python Developer", "Creative Coder"],
    description: "Building digital experiences that blend aesthetic perfection with robust engineering.",
    socials: {
      github: "https://github.com/patelhemit",
      linkedin: "https://www.linkedin.com/in/patel-hemit/",
      whatsapp: "https://wa.me/918320301352",
      email: "mailto:patelhemit1212@gmail.com"
    }
  },
  projects: [
    {
      id: 0,
      title: "QuickBlog",
      description: "A comprehensive blog management system where admins manage posts and moderation. Users can create content, like, comment, and report inappropriate content.",
      summary: "QuickBlog is a sophisticated MERN stack application designed for dynamic content management. It features a robust multi-role authentication system that distinguishes between Admins, Writers, and regular Users. The platform empowers writers with a rich-text editing experience, while admins benefit from a powerful moderation suite to maintain community standards. Real-time interactions like instant commenting and sentiment-aware reporting ensure a safe and engaging environment for all users.",
      tags: ["React", "Node.js", "MongoDB", "Express", "JWT", "Mongoose"],
      image: "/quickblog_thumbnail.png",
      links: {
        demo: "https://quickblog-frontend-nine.vercel.app/",
        github: "https://github.com/darjishyam/Quickblog"
      },
      features: [
        "Admin Dashboard for managing posts and users",
        "Content moderation tools (approve/reject logs)",
        "User interactions: Likes, Comments, and Reporting",
        "Role-based authentication (Admin/User/Writer)",
        "Rich text editor for content creation",
        "Responsive design for all devices"
      ]
    },
    {
      id: 1,
      title: "WhatsApp Clone with AI & Calls",
      description: "A complete WhatsApp clone developed with React Native, featuring real-time messaging, audio and video calls, and an integrated AI chat assistant.",
      summary: "This comprehensive chat application perfectly replicates the core WhatsApp experience while introducing advanced capabilities. It includes real-time messaging, high-quality audio and video calling functionality, and an integrated Meta AI for intelligent conversational intelligence. The app also features a complete authentication flow (Phone, OTP, Profile Setup), seamless tab navigation (Chats, Updates, Communities, Calls), and QR code sharing.",
      tags: ["React Native", "WebRTC", "Socket.io", "Meta AI", "Expo", "Full-Stack"],
      image: "/chatss/Screenshot 2026-01-28 121450.png",
      gallery: [
        "/chatss/Screenshot 2026-01-28 121450.png",
        "/chatss/Screenshot 2026-02-13 145400.png",
        "/chatss/Screenshot 2026-02-18 174840.png",
        "/chatss/Screenshot 2026-02-19 154023.png",
        "/chatss/Screenshot 2026-03-05 104732.png",
        "/chatss/Screenshot 2026-03-05 105727.png",
        "/chatss/Screenshot 2026-03-11 150929.png",
        "/chatss/Screenshot 2026-03-12 165108.png",
        "/chatss/Screenshot 2026-03-24 123158.png"
      ],
      links: {
        demo: "#",
        github: "https://github.com/PatelHemit/Chat-App"
      },
      features: [
        "Real-time audio and video calling functionality",
        "Integrated AI Chat feature for smart responses and assistance",
        "WhatsApp-style UI with accurate theme colors and tab navigation",
        "Complete authentication flow (Phone signup, OTP, Profile)",
        "QR Code generation and scanning for easy contact sharing"
      ]
    },
    {
      id: 6,
      title: "TrafficTelligence",
      description: "Advanced Traffic Volume Estimation using Machine Learning to solve real-world urban traffic challenges.",
      summary: "A collaborative machine learning project focusing on predicting and estimating traffic volumes using advanced data modeling techniques. Built in partnership with a fellow developer, this project explores regression models, data preprocessing, and predictive analytics to provide accurate traffic volume estimations.",
      tags: ["Python", "Machine Learning", "Data Science", "Pandas", "Scikit-Learn"],
      image: "/quickblog_thumbnail.png", // Placeholder image, can be updated later
      links: {
        demo: "#",
        github: "https://github.com/patelhemal2010/TrafficTelligence-Advanced-Traffic-Volume-Estimation-with-Machine-Learning"
      },
      features: [
        "Collaborative Machine Learning research and implementation",
        "Advanced data preprocessing and feature engineering",
        "Predictive modeling for urban traffic volume estimation",
        "Exploratory Data Analysis (EDA) on large traffic datasets"
      ]
    }
  ],
  skills: [
    {
      category: "Frontend Development",
      items: [
        { name: "React", icon: <FaReact />, percentage: 95, color: "#61DAFB" },
        { name: "Next.js", icon: <SiNextdotjs />, percentage: 92, color: "#000000" },
        { name: "HTML5", icon: <FaHtml5 />, percentage: 98, color: "#E34F26" },
        { name: "CSS3", icon: <FaCss3Alt />, percentage: 95, color: "#1572B6" },
        { name: "TypeScript", icon: <SiTypescript />, percentage: 85, color: "#3178C6" }
      ]
    },
    {
      category: "Backend Development",
      items: [
        { name: "Node.js", icon: <FaNodeJs />, percentage: 90, color: "#339933" },
        { name: "GraphQL", icon: <SiGraphql />, percentage: 85, color: "#E10098" },
        { name: "Docker", icon: <FaDocker />, percentage: 70, color: "#2496ED" },
        { name: ".NET Core", icon: <SiDotnet />, percentage: 80, color: "#512BD4" }
      ]
    },
    {
      category: "Database",
      items: [
        { name: "MongoDB", icon: <SiMongodb />, percentage: 88, color: "#47A248" },
        { name: "PostgreSQL", icon: <SiPostgresql />, percentage: 82, color: "#336791" },
        { name: "SQL", icon: <FaDatabase />, percentage: 85, color: "#F29111" }
      ]
    },
    {
      category: "Programming Languages",
      items: [
        { name: "Java", icon: <FaJava />, percentage: 85, color: "#007396" },
        { name: "Python", icon: <FaPython />, percentage: 80, color: "#3776AB" },
        { name: "C#", icon: <FaCode />, percentage: 78, color: "#239120" }
      ]
    }
  ],
  experience: [
    {
      id: 1,
      role: "Intern Developer",
      company: "Bytesved Technologies LLP",
      location: "Gandhinagar",
      duration: "04 Dec 2025 – 04 June 2026",
      status: "Present",
      description: "Contributing to the live project titled 'Chat App', developing cross-platform mobile applications. Involved in frontend and backend development, implementing real-time features, API integrations, testing, and documentation.",
      tech: ["React.js", "Expo (React Native)", "Node.js", "Express.js", "Socket.IO", "Git"]
    },
    {
      id: 2,
      role: "Web Development Intern",
      company: "PROXENIX",
      location: "Delhi",
      duration: "June 2024 – May 2025",
      status: "Completed",
      description: "Developed and tested web applications using HTML, CSS, JavaScript, and React. Managed version control using Git for collaborative development. Analyzed user requirements and converted them into functional solutions. Worked with designers to build user-friendly UI components.",
      tech: ["HTML", "CSS", "JavaScript", "React", "Git"]
    }
  ],
  hobbies: [
    { name: "Cricket", description: "Passionate about cricket, enjoying both playing and analyzing the game's strategies.", icon: "🏏" },
    { name: "Mathematics", description: "Exploring the elegance of numbers, logic, and solving complex problems.", icon: "📐" },
    { name: "Gaming", description: "Exploring immersive worlds in RPGs and strategy games.", icon: "🎮" },
    { name: "Traveling", description: "Experiencing new cultures and cuisines.", icon: "✈️" }
  ],
  contact: {
    email: "patelhemit1212@gmail.com",
    phone: "+91 8320301352",
    location: "Gujarat, India"
  }
};
