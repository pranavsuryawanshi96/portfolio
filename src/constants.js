// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import sassLogo from "./assets/tech_logo/sass.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import reduxLogo from "./assets/tech_logo/redux.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import materialuiLogo from "./assets/tech_logo/materialui.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import springbootLogo from "./assets/tech_logo/springboot.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import javaLogo from "./assets/tech_logo/java.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import netlifyLogo from "./assets/tech_logo/netlify.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import postgreLogo from "./assets/tech_logo/postgre.png";

// Experience Section Logo's
import CVLogo from "./assets/company_logo/logo-cv1.png";

// Education Section Logo's
import sguLogo from "./assets/education_logo/sgu.png";

// Project Section Logo's
import HeartBridgeLogo from "./assets/work_logo/HeartBridge.png";
import amazonLogo from "./assets/work_logo/amazonLogo.png";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "SASS", logo: sassLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Redux", logo: reduxLogo },
      { name: "Next JS", logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Material UI", logo: materialuiLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend Learning",
    skills: [
      { name: "Node JS • Currently Learning", logo: nodejsLogo },
      { name: "Express JS • Exploring Next", logo: expressjsLogo },
      { name: "Spring Boot • Exploring Next", logo: springbootLogo },
      { name: "PostgreSQL • Exploring Next", logo: postgreLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
      { name: "Java", logo: javaLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Netlify", logo: netlifyLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: CVLogo,
    role: "Software Engineer",
    company: "ConceptVines AI",
    date: "January 2025 - Present",
    desc: "Passionate about crafting modern web applications with a focus on performance and user experience. Continuously expanding my skill set by exploring backend technologies such as Node.js and Spring Boot, with the goal of becoming a proficient full-stack developer.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: sguLogo,
    school: "Sanjay Ghodawat University Kolhapur",
    date: "June 2019 - July 2023",
    grade: "7.18 CGPA",
    desc: "Completed my Bachelor's degree in Mechanical Engineering and developed a strong interest in the IT field and software development. This passion motivated me to transition into technology and continuously enhance my programming and problem-solving skills.",
    degree: "Bachelor of Technology (B.Tech)",
  },
];

export const projects = [
  {
    id: 0,
    title: "HeartBridge-WebApp",
    description:
      "Deeper Connections, One Question at a Time Imagine a platform where you can ask the questions that truly matter — to your partner, best friend, or family member. They answer honestly, and you discover new dimensions of your relationship.",
    image: HeartBridgeLogo,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
    github: "https://github.com/pranavsuryawanshi96/HeartBridge-WebApp",
    webapp: "https://heart-bridge-web-app.vercel.app/",
  },

  {
    id: 1,
    title: "Amazon Vanilla JavaScript Clone",
    description:
      "A responsive e-commerce web application built using HTML, CSS, and Vanilla JavaScript, replicating core Amazon shopping functionalities. The project features dynamic product listings, quantity selection, and a fully functional shopping cart with seamless add-to-cart. Implemented a complete checkout flow with order summary, price calculation, and responsive UI, delivering a real-world online shopping experience",
    image: amazonLogo,
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/pranavsuryawanshi96/javascript-amazon-project",
    webapp: "https://amazonjscopy.netlify.app/",
  },
];
