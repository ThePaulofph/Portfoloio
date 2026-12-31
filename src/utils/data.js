import {
  FaReact,
  FaHtml5,
  FaCss3,
  FaNodeJs,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";
import { BiLogoJavascript } from "react-icons/bi";
import {
  SiExpress,
  SiCoreldraw,
  SiMongodb,
  SiMysql,
  SiWebpack,
} from "react-icons/si";
import {
  VscVscode,
  VscCommentUnresolved,
  VscTerminalPowershell,
} from "react-icons/vsc";
import { FaGitAlt, FaTwitter, FaDribbble } from "react-icons/fa";
import { MdGroup } from "react-icons/md";
import PROJECT_IMG_1 from "../assets/images/image1.png";
import PROJECT_IMG_2 from "../assets/images/studdiBuddii.jpg";
import PROJECT_IMG_3 from "../assets/images/image3.png";
import PROJECT_IMG_4 from "../assets/images/image.png";
import PROJECT_IMG_5 from "../assets/images/image5.png";
import PROJECT_IMG_6 from "../assets/images/image4.png";
import PROJECT_IMG_7 from "../assets/images/image6.jpg";
import PROJECT_IMG_8 from "../assets/images/image7.jpg";
import PROJECT_IMG_9 from "../assets/images/imageApp.jpg";
import PROJECT_IMG_10 from "../assets/images/spinel.jpg";
import DESIGN_IMG_1 from "../assets/images/designimage1.jpg";
import DESIGN_IMG_2 from "../assets/images/designimage2.jpg";
import DESIGN_IMG_3 from "../assets/images/designimage3.jpg";
import DESIGN_IMG_4 from "../assets/images/designimage4.jpg";
import DESIGN_IMG_5 from "../assets/images/designimage5.jpg";
import DESIGN_IMG_6 from "../assets/images/SavageGadgets1.jpg";
import DESIGN_IMG_7 from "../assets/images/designimage7.jpg";
import DESIGN_IMG_8 from "../assets/images/designimage8.jpg";
import DESIGN_IMG_9 from "../assets/images/designimage9.jpg";
import DESIGN_IMG_10 from "../assets/images/designimage10.jpg";
import DESIGN_IMG_11 from "../assets/images/designimage11.jpg";
import DESIGN_IMG_12 from "../assets/images/designimage12.jpg";
import DESIGN_IMG_13 from "../assets/images/designimage13.jpg";
import DESIGN_IMG_14 from "../assets/images/designimage14.jpg";
import DESIGN_IMG_15 from "../assets/images/designimage15.jpg";
import DESIGN_IMG_16 from "../assets/images/designimage16.jpg";
import DESIGN_IMG_17 from "../assets/images/designimage17.jpg";
import DESIGN_IMG_18 from "../assets/images/designimage18.jpg";
import DESIGN_IMG_19 from "../assets/images/designimage19.jpg";
import DESIGN_IMG_20 from "../assets/images/designimage20.jpg";
import DESIGN_IMG_21 from "../assets/images/designimage21.jpg";
import DESIGN_IMG_22 from "../assets/images/designimage22.jpg";
import DESIGN_IMG_23 from "../assets/images/designimage23.jpg";
import DESIGN_IMG_24 from "../assets/images/Liveth.jpg";
import DESIGN_IMG_25 from "../assets/images/ELLA_NAAS.jpg";
import DESIGN_IMG_26 from "../assets/images/madam_Ify.jpg";
import react from "../assets/images/react-removebg-preview.png";
import html from "../assets/images/html-removebg-preview.png";
import css from "../assets/images/css-removebg-preview.png";
import js from "../assets/images/Js-removebg-preview.png";
import corel from "../assets/images/corel-removebg-preview.png";
import vs from "../assets/images/visual-studio-code-removebg-preview.png";
import git from "../assets/images/github.png";
import node from "../assets/images/nodejsDark.jpg";
import express from "../assets/images/express.jpg";
import mongo from "../assets/images/mongo.jpg";

export const PAGES = [
  {
    id: "01",
    label: "HomePage",
    path: "/home",
  },

  {
    id: "02",
    label: "ViewallWorks",
    path: "/viewall",
  },
];

export const MENU_LINKS = [
  { id: "01", label: "Home", offset: -100, to: "hero", path: "/#hero" },
  { id: "02", label: "Skills", offset: -80, to: "skills", path: "/#skills" },
  {
    id: "04",
    label: "Projects",
    offset: -80,
    to: "projects",
    path: "/#projects",
  },
  { id: "03", label: "About Me", offset: -80, to: "about", path: "/#about" },
  { id: "05", label: "Contact", offset: -80, to: "contact", path: "/#contact" },
];

export const STATS = [
  { id: "01", count: "4+", add: "+", label: `Years of \nExperience` },
  { id: "02", count: "4", label: `Certifications \nEarned` },
  { id: "03", count: "29+", add: "+", label: `Projects \nCompleted` },
  { id: "04", count: "19", label: `Happy  \nClients` },
];

export const SKILL_TABS = [
  { id: "01", label: "All", value: "all" },
  { id: "02", label: "Frontend", value: "frontend" },
  { id: "03", label: "Backend", value: "backend" },
  { id: "04", label: "Design", value: "design" },
  { id: "05", label: "Tools", value: "tools" },
  { id: "06", label: "Professional", value: "professional" },
];

export const SKILLS = [
  // FRONTEND DEVELOPMENT
  {
    id: "01",
    icon: FaReact,
    skill: "React.js",
    progress: 90,
    type: "frontend",
    description:
      "Building responsive, component-based web applications with reusable components, state management and interactive user interfaces.",
  },
  {
    id: "02",
    icon: FaHtml5,
    skill: "HTML5",
    progress: 90,
    type: "frontend",
    description:
      "Writing semantic and accessible markup to create well-structured web pages with a focus on usability and SEO.",
  },
  {
    id: "03",
    icon: FaCss3,
    skill: "CSS",
    progress: 88,
    type: "frontend",
    description:
      "Creating responsive layouts, animations and polished interfaces across different screen sizes and devices.",
  },
  {
    id: "04",
    icon: BiLogoJavascript,
    skill: "JavaScript",
    progress: 85,
    type: "frontend",
    description:
      "Developing interactive web functionality using modern JavaScript, asynchronous operations and reusable logic.",
  },

  // BACKEND DEVELOPMENT
  {
    id: "05",
    icon: FaNodeJs,
    skill: "Node.js",
    progress: 82,
    type: "backend",
    description:
      "Developing server-side applications, handling application logic and building backend services with Node.js.",
  },
  {
    id: "06",
    icon: SiExpress,
    skill: "Express.js",
    progress: 82,
    type: "backend",
    description:
      "Building RESTful APIs, middleware, authentication flows and backend routes for web applications.",
  },
  {
    id: "07",
    icon: SiMongodb,
    skill: "MongoDB",
    progress: 85,
    type: "backend",
    description:
      "Working with NoSQL databases, designing Mongoose schemas and managing application data and relationships.",
  },
  {
    id: "08",
    icon: VscTerminalPowershell,
    skill: "REST APIs & JSON",
    progress: 82,
    type: "backend",
    description:
      "Designing and integrating API endpoints, handling JSON data and connecting frontend applications to backend services.",
  },

  // DESIGN
  {
    id: "09",
    icon: SiCoreldraw,
    skill: "CorelDRAW",
    progress: 92,
    type: "design",
    description:
      "Creating brand identities, logos, promotional graphics, flyers and visual communication materials.",
  },

  // DEVELOPMENT TOOLS
  {
    id: "10",
    icon: FaGitAlt,
    skill: "Git & GitHub",
    progress: 82,
    type: "tools",
    description:
      "Managing source code, tracking changes, working with branches and maintaining development projects using Git and GitHub.",
  },
  {
    id: "11",
    icon: VscVscode,
    skill: "Visual Studio Code",
    progress: 92,
    type: "tools",
    description:
      "Using VS Code, extensions, integrated terminals and debugging tools to support an efficient development workflow.",
  },

  // PROFESSIONAL CAPABILITIES
  {
    id: "12",
    icon: MdGroup,
    skill: "Collaboration",
    progress: 90,
    type: "professional",
    description:
      "Working with people, exchanging ideas, receiving feedback and contributing towards shared project goals.",
  },
  {
    id: "13",
    icon: VscCommentUnresolved,
    skill: "Problem Solving",
    progress: 88,
    type: "professional",
    description:
      "Breaking down technical and creative challenges, researching solutions and applying practical approaches to get things done.",
  },
];

export const ABOUT_ME = {
  content: `I'm Chibueze Ndubuisi Adibe, professionally known as Paulofph — a Brand Designer, Full-Stack Developer, IT Professional and the founder of PassCityAi. My journey revolves around creativity, technology and the desire to turn ideas into meaningful solutions. I enjoy working across different areas of technology and design, bringing together visual communication, functionality and problem-solving to create experiences that serve real purposes.

As a designer, I work on brand identities, graphics and visual experiences that help businesses communicate their ideas and connect with their audiences. As a developer, I build responsive websites, full-stack applications and interactive digital products using modern web technologies. My technical interests span frontend development, backend engineering, databases, APIs and building scalable solutions.

Beyond working on client projects and creative ideas, I'm the founder of PassCityAi, an AI-powered learning, gaming and career community designed to bridge the gap between education and employment. Through PassCityAi, I'm working on solutions that help students learn more effectively, engage with educational communities and prepare for career opportunities. Building PassCityAi allows me to apply my design, development and product-building skills to a product with a bigger purpose.

I believe that technology is most valuable when it solves problems, design is most effective when it communicates clearly, and great ideas deserve the opportunity to become real products. Whether I'm designing for a brand, developing an application, exploring a new technology or building a product from the ground up, I approach every project with curiosity, creativity and a commitment to continuous improvement.

I'm always open to meaningful collaborations, interesting projects, professional opportunities and conversations with people who believe in creating something valuable.`,

  email: "pauladibe24@gmail.com",
  phone: "+234 810 981 7134",

  website: "https://paulofph.com",

  github: "ThePaulofph",
  githubUrl: "https://github.com/ThePaulofph",

  instagram: "Instagram",
  instagramUrl: "https://www.instagram.com/paul.adibe.754",

  linkedinUrl: "https://linkedin.com/in/chibueze-adibe-280126282",

  socialLinks: [
    {
      id: "01",
      label: "Facebook",
      icon: FaFacebook,
      Link: "https://facebook.com/paul.adibe.754",
    },
    {
      id: "02",
      label: "Instagram",
      icon: FaInstagram,
      Link: "https://www.instagram.com/paul.adibe.754",
    },
    {
      id: "03",
      label: "Twitter",
      icon: FaTwitter,
      Link: "https://twitter.com/paul_adibe",
    },
    {
      id: "04",
      label: "LinkedIn",
      icon: FaLinkedin,
      Link: "https://linkedin.com/in/chibueze-adibe-280126282",
    },
    {
      id: "05",
      label: "GitHub",
      icon: FaGithub,
      Link: "https://github.com/ThePaulofph",
    },
  ],
};

export const PROJECTS = [

  {
    id: 1,
    title: "PassCityAi",
    subtitle: "AI-Powered Learning, Gaming & Career Community",
    image: PROJECT_IMG_2,
    tags: [
      "REACT",
      "JAVASCRIPT",
      "NODE.JS",
      "EXPRESS.JS",
      "MONGODB",
      "SOCKET.IO",
      "GEMINI AI",
    ],
    Link: "https://passcityai.com",

    overview:
      "PassCityAi is an AI-powered learning, gaming and career community built to bridge the gap between education and employment. It brings learning resources, exam preparation, interactive educational experiences and career development tools together in one platform.",

    challenge:
      "Students need effective ways to understand learning materials and prepare for examinations, while graduates need practical support with CV preparation, interviews and finding suitable job opportunities.",

    solution:
      "PassCityAi brings AI-assisted studying, exam preparation, educational games, communities and career tools into one connected digital experience.",

    features: [
      {
        title: "AI-Powered Study Tools",
        description:
          "Upload learning materials and use AI to generate summaries, flashcards and quizzes.",
      },
      {
        title: "Exam Preparation",
        description:
          "Practice professional and academic examinations through question banks, CBT experiences and progress tracking.",
      },
      {
        title: "Game-Based Learning",
        description:
          "Interactive learning experiences such as Study Blast and Word Puzzle, with competitive leaderboards.",
      },
      {
        title: "Learning Communities",
        description:
          "Connect with other learners, share ideas and participate in educational communities.",
      },
      {
        title: "Career Development",
        description:
          "Career tools for CV creation, cover letters and interview preparation.",
      },
      {
        title: "AI CV & Job Matching",
        description:
          "Upload CVs for AI analysis and discover job opportunities matched to qualifications and experience.",
      },
    ],

    role: [
      "Product Concept & Direction",
      "Brand & Interface Design",
      "Frontend Development",
      "Backend Engineering",
      "Database Design",
      "AI Integration",
    ],

    technologies: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Gemini AI",
      "Cloudinary",
      "REST APIs",
    ],
  },

  {
    id: 2,
    title: "Anonymous Poll App",
    subtitle: "Real-Time Anonymous Voting Platform",
    image: PROJECT_IMG_1,
    tags: ["REACT", "CSS", "NODE.JS", "EXPRESS.JS", "MONGODB"],
    Link: "https://pollapp-ovb9.onrender.com",

    overview:
      "An anonymous polling application designed to allow users to create polls, participate in voting and view results without publicly revealing their identities.",

    challenge:
      "Creating a simple polling experience where users can participate in votes while keeping their identities private.",

    solution:
      "Developed a full-stack polling application with a frontend interface and backend services for managing polls and votes.",

    features: [
      {
        title: "Poll Creation",
        description: "Users can create polls and provide voting options.",
      },
      {
        title: "Anonymous Voting",
        description: "Participate in polls without publicly displaying voter identities.",
      },
      {
        title: "Voting Results",
        description: "View poll results after participating.",
      },
    ],

    role: [
      "Frontend Development",
      "Backend Development",
      "Database Integration",
      "API Development",
    ],

    technologies: [
      "React.js",
      "CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },

  {
    id: 3,
    title: "Spinel Hub",
    subtitle: "E-Commerce Platform for Personalized Gifts",
    image: PROJECT_IMG_10,
    tags: ["REACT", "CSS", "NODE.JS", "EXPRESS.JS", "MONGODB", "SOCKET.IO"],
    Link: "https://spinelhub.onrender.com",

    overview:
      "Spinel Hub is an e-commerce project focused on personalized gifts and providing an online shopping experience.",

    challenge:
      "Creating an online platform where customers can explore products and interact with an e-commerce interface.",

    solution:
      "Built a full-stack web application combining a React frontend with backend services and database functionality.",

    features: [
      {
        title: "Product Browsing",
        description: "Explore products through an online shopping interface.",
      },
      {
        title: "Interactive Experience",
        description: "A responsive interface for interacting with the platform.",
      },
      {
        title: "Backend Integration",
        description: "Server-side functionality and database integration.",
      },
    ],

    role: [
      "Frontend Development",
      "Backend Development",
      "Database Integration",
    ],

    technologies: [
      "React.js",
      "CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
    ],
  },

  {
    id: 4,
    title: "ImageApp",
    subtitle: "Full-Stack Image Upload & Management Application",
    image: PROJECT_IMG_9,
    tags: ["REACT", "CSS", "NODE.JS", "EXPRESS.JS", "CLOUDINARY", "MONGODB"],
    Link: "https://imageapp-8ufl.onrender.com",

    overview:
      "ImageApp is a full-stack application built around uploading and managing images through a web interface.",

    challenge:
      "Building an application that handles image uploads and connects frontend interactions with cloud-based image storage.",

    solution:
      "Developed a web application with frontend interfaces, backend processing and Cloudinary integration for image management.",

    features: [
      {
        title: "Image Upload",
        description: "Upload images through the application.",
      },
      {
        title: "Cloud Storage",
        description: "Integrate Cloudinary for image storage and management.",
      },
      {
        title: "Database Integration",
        description: "Manage application data through MongoDB.",
      },
    ],

    role: [
      "Frontend Development",
      "Backend Development",
      "Cloudinary Integration",
      "Database Integration",
    ],

    technologies: [
      "React.js",
      "CSS",
      "Node.js",
      "Express.js",
      "Cloudinary",
      "MongoDB",
    ],
  },



  // {
  //     id: 2,
  //       title:
  //         "API PROJECTS  | REACT JS, CSS, API'S",
  //         image: PROJECT_IMG_8,
  //         tags:["React", "CSS", "HARRY POTTER API", "NEWS API"],
  //         Link:"https://github.com/Paul1ofph/ChurchLocator",
  // },
  // {
  //     id: 3,
  //      title:
  //         "Bento Box Design Layout | REACT JS, CSS,",
  //         image: PROJECT_IMG_7,
  //         tags:["REACT", "CSS",],
  //         Link:"https://github.com/Paul1ofph/betobox",
  // },

  // {
  //     id: 10,
  //     title:
  //         "Atech Books | REACT JS, CSS",
  //         image: PROJECT_IMG_5,
  //         tags:["REACT", "CSS"],
  //         Link:"https://reactproject-b07j.onrender.com",
  // },
  // {
  //     id: 6,
  //     title:
  //         "Atech Image | HTML, CSS, JAVASCRIPT",
  //         image: PROJECT_IMG_6,
  //         tags:["HTML", "CSS", "JAVASCRIPT"],
  //         Link:"https://reactproject-b07j.onrender.com",
  // },

  // {
  //     id: 7,
  //     title:
  //         "Group Hackathon landing page Project for MRsoft furniture store | HTML, CSS, JAVASCRIPT",
  //         image: PROJECT_IMG_2,
  //         tags:["HTML", "CSS", "JAVASCRIPT"],
  //         Link:"https://hackathon-t5nl.onrender.com",
  // },

  // {
  //     id: 8,
  //     title:
  //         "Landing Page for a WristWatch Brand | HTML, CSS, JAVASCRIPT",
  //         image: PROJECT_IMG_3,
  //         tags:["HTML", "CSS", "JAVASCRIPT"],
  //         Link:"https://zircon-accesories.onrender.com",
  // },
  // {
  //     id: 9,
  //     title:
  //         "Group Hackathon Budget Calculator Project | HTML, CSS, JAVASCRIPT",
  //         image: PROJECT_IMG_4,
  //         tags:["HTML", "CSS", "JAVASCRIPT"],
  //         Link:"https://budget-calculator-azaa.onrender.com",
  // },
];

export const DESIGNPROJECTS = [
  {
    id: 1,
    title: "ATECH GRAPHICS BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_1,
    tags: ["Corel Draw"],
  },

  {
    id: 2,
    title: "MIPO GADGETS BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_2,
    tags: ["Corel Draw"],
  },

  {
    id: 3,
    title: "Tricees Couture BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_24,
    tags: ["Corel Draw"],
  },
  {
    id: 4,
    title:
      "National Association of Adventist Students (NAAS) OGUN ZONE | Corel Draw",
    image: DESIGN_IMG_25,
    tags: ["Corel Draw"],
  },
  {
    id: 5,
    title: "Code Explorer Summer Code Camp | Corel Draw",
    image: DESIGN_IMG_26,
    tags: ["Corel Draw"],
  },

  {
    id: 6,
    title: "Ishaku GADGETS BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_6,
    tags: ["Corel Draw"],
  },

  //   {
  //id: 7,
  //title:
  //   "MIPO GADGETS BRAND Flyer Design | Corel Draw",
  //image: DESIGN_IMG_7,
  //tags:["Corel Draw"],
  //},

  {
    id: 8,
    title: "NAILS BY PRESH-WALTZ BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_8,
    tags: ["Corel Draw"],
  },

  {
    id: 9,
    title: "SOU_SLEEK BRAND Logo Design | Corel Draw",
    image: DESIGN_IMG_9,
    tags: ["Corel Draw"],
  },

  // {
  //     id: 10,
  //     title:
  //         "MIPO GADGETS BRAND Business Card Design | Corel Draw",
  //         image: DESIGN_IMG_10,
  //         tags:["Corel Draw"],
  // },

  {
    id: 11,
    title: "ZINA MEDIA BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_11,
    tags: ["Corel Draw"],
  },

  {
    id: 12,
    title:
      "NIGERIAN ASSOCIATION OF ADVENTIST STUDENTS (NAAS) ADELEKE UNIVERSITY CHAPTER Flyer Design | Corel Draw",
    image: DESIGN_IMG_12,
    tags: ["Corel Draw"],
  },

  {
    id: 13,
    title: "MIPO GADGETS Flyer Design | Corel Draw",
    image: DESIGN_IMG_13,
    tags: ["Corel Draw"],
  },

  {
    id: 14,
    title: "HEPH BRAND Logo Design | Corel Draw",
    image: DESIGN_IMG_14,
    tags: ["Corel Draw"],
  },

  {
    id: 15,
    title: "BELLAURA BRAND Logo Design | Corel Draw",
    image: DESIGN_IMG_15,
    tags: ["Corel Draw"],
  },

  {
    id: 16,
    title:
      "EQUITY CHAMBERS, FACULTY OF LAW, IMO STATE UNIVERSITY. Flyer Design | Corel Draw",
    image: DESIGN_IMG_16,
    tags: ["Corel Draw"],
  },

  {
    id: 17,
    title: "MIPO GADGETS BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_17,
    tags: ["Corel Draw"],
  },

  {
    id: 18,
    title: "MIPO GADGETS BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_18,
    tags: ["Corel Draw"],
  },

  {
    id: 19,
    title: "NAILS BY PRESH-WALTZ BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_19,
    tags: ["Corel Draw"],
  },

  {
    id: 20,
    title: "SAVERA AFRICA GENDER INITIATIVE (SAGI) Flyer Design | Corel Draw",
    image: DESIGN_IMG_20,
    tags: ["Corel Draw"],
  },

  {
    id: 21,
    title: "NAILS BY PRESH-WALTZ BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_21,
    tags: ["Corel Draw"],
  },

  {
    id: 22,
    title: "SOU_SLEEK BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_22,
    tags: ["Corel Draw"],
  },

  {
    id: 23,
    title: "MIPO GADGETS BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_23,
    tags: ["Corel Draw"],
  },
  {
    id: 24,
    title: "RAE'S OUTLET BRAND Flyer Design | Corel Draw",
    image: DESIGN_IMG_3,
    tags: ["Corel Draw"],
  },

  {
    id: 25,
    title: "SAVERA AFRICA GENDER INITIATIVE (SAGI) Flyer Design | Corel Draw",
    image: DESIGN_IMG_4,
    tags: ["Corel Draw"],
  },

  {
    id: 26,
    title: "VALLEYVIEW SEVENTH-DAY ADVENTIST CHURCH Flyer Design | Corel Draw",
    image: DESIGN_IMG_5,
    tags: ["Corel Draw"],
  },
];

export const collabApps = [
  {
    id: "0",
    title: "React",
    icon: react,
    width: 46,
    height: 36,
  },
  {
    id: "1",
    title: "HTML",
    icon: html,
    width: 34,
    height: 36,
  },
  {
    id: "2",
    title: "CSS",
    icon: css,
    width: 46,
    height: 28,
  },
  {
    id: "3",
    title: "JavaScript",
    icon: js,
    width: 55,
    height: 35,
  },
  // {
  //   id: "4",
  //   title: "API",
  //   icon: api,
  //   width: 34,
  //   height: 34,
  // },
  {
    id: "5",
    title: "Github",
    icon: git,
    width: 34,
    height: 34,
  },
  {
    id: "6",
    title: "CorelDraw",
    icon: corel,
    width: 46,
    height: 34,
  },
  {
    id: "7",
    title: "VsCode",
    icon: vs,
    width: 38,
    height: 32,
  },
  {
    id: "8",
    title: "Node js",
    icon: node,
    width: 38,
    height: 32,
  },
  {
    id: "9",
    title: "Express js",
    icon: express,
    width: 38,
    height: 32,
  },
  {
    id: "10",
    title: "Mongo DB",
    icon: mongo,
    width: 38,
    height: 32,
  },
];
