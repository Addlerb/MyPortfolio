const settings = {
};

// SEO Related settings
const seo = {
  title: "Abdulsalam Adeyanju | Software Engineer Portfolio",
  description:
    "Portfolio of Abdulsalam Adeyanju, a Software Engineer with 3+ years of experience in Frontend development, specializing in React, JavaScript, and TypeScript.",
  og: {
    title: "Abdulsalam Adeyanju | Software Engineer Portfolio",
    type: "website",
    url: "https://yourportfolio.com", // Replace with your actual portfolio URL (e.g., https://abdulsalam-portfolio.vercel.app)
    image: "https://yourportfolio.com/images/profile.jpg", // Replace with a professional image URL
    site_name: "Abdulsalam Adeyanju Portfolio",
  },
  twitter: {
    handle: "@_Addlerb",
    site: "@_Addlerb",
    cardType: "summary_large_image",
  },
};

// Home Page
const greeting = {
  title: "Abdulsalam Adeyanju",
  logo_name: "MY PORTFOLIO",
  nickname: "Software Engineer",
  subTitle:
    "I am a Software engineer with 3+ years of experience. Proficient in Frontend development. Knowledgeable in modern software development best practices, tools, algorithms, and concepts. I enjoy building communities and sharing my knowledge. I never stop learning.",
  githubProfile: "https://github.com/Addlerb",
};

const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/Addlerb",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/abdulsalam-adeyanju-4319b5182/",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "Gmail",
    link: "mailto:abdulsalamadeyanju@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
  {
    name: "Twitter",
    link: "https://twitter.com/_Addlerb",
    fontAwesomeIcon: "fa-twitter",
    backgroundColor: "#1DA1F2",
  },
];

const skills = {
  data: [
    {
      title: "Full-Stack Development",
      fileName: "fullstack",
      skills: [
        {
          title: "Software Engineering",
          image:
            "https://res.cloudinary.com/dvd8hlffl/image/upload/v1704991866/type_j3bfue.png",
          skill:
            "HTML, CSS, JavaScript, TypeScript, Reactjs, Nextjs, React Native, PHP, MySQL, Tailwind, Shadcn, Bootstrap, Mantine UI",
        },
        {
          title: "Version Control / Collaboration",
          image:
            "https://res.cloudinary.com/dvd8hlffl/image/upload/v1704991333/vcs_mhumco.png",
          skill: "Git, Github, Bit Bucket, Slack, Discord, Teams, Trello",
        },
        {
          title: "Programming and Scripting",
          image:
            "https://res.cloudinary.com/dvd8hlffl/image/upload/v1704991334/code_wtnzgi.png",
          skill:
            "JavaScript, TypeScript, PHP, Python, Object-Oriented Programming, Data Structures and Algorithms",
        },
        {
          title: "Others",
          skill:
            "Mathematics and Statistics, Machine Learning and Artificial Intelligence, Computer Engineering, Microsoft Excel, Problem-Solving, Administrative Management",
        },
      ],
    },
  ],
};

const degrees = {
  degrees: [
    {
      date: "2018-2024",
      degree: "Bachelor's Degree",
      title: "Ladoke Akintola University of Technology",
      subtitle: "B.Tech. in Computer Science",
    },
    {
      date: "2011-2017",
      degree: "High School",
      title: "Federal Government College, Ogbomoso, Oyo State",
      subtitle: "SSCE",
    },
  ],
};

const certifications = {
  certifications: [
    {
      id: "0",
      title: "Digital Skills Training",
      subtitle: "National Information Technology Development Agency (NITDA)",
      year: "2021",
      logo_path: "/images/nitda-logo.png",
      certificate_link: "",
      alt_name: "NITDA",
      color_code: "#013856",
    },
    {
      id: "1",
      title: "Cisco IT Essentials Examination",
      subtitle: "Cisco (Participant)",
      year: "2017",
      logo_path: "/images/cisco-logo.png",
      certificate_link: "",
      alt_name: "Cisco",
      color_code: "#1F3BB3",
    },
    {
      id: "2",
      title: "Cisco NetRiders Africa Competition",
      subtitle: "Cisco (Participant)",
      year: "2017",
      logo_path: "/images/cisco-logo.png",
      certificate_link: "",
      alt_name: "Cisco",
      color_code: "#1F3BB3",
    },
    {
      id: "3",
      title: "Summer Code School",
      subtitle: "Participant",
      year: "2016",
      logo_path: "/images/summer-code-logo.png",
      certificate_link: "",
      alt_name: "Summer Code School",
      color_code: "#4285F4",
    },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship, and Volunteership",
  sections: [
    {
      title: "Work Experience",
      experiences: [
        {
          title: "NYSC IT Support / Web Development Intern",
          company: "Federal Inland Revenue Service (FIRS)",
          company_url: "https://www.firs.gov.ng/",
          logo_path:
            "https://www.firs.gov.ng/wp-content/uploads/2021/03/firs-logo.png",
          duration: "2025 - Present",
          location: "FCT, Abuja, Nigeria",
          description:
            "Developed and maintained internal web applications using React and PHP, enhancing user interfaces for improved functionality. Participated in documentation and planning meetings for IT improvements. Collaborated with senior developers to design and integrate front-end components with backend services, ensuring seamless data flow. Participated in code reviews, adopting best practices to improve code quality and application performance. Provided technical support and system diagnostics for internal users. Collaborated with seniors to troubleshoot and improve enterprise tools.",
          color: "#004793",
        },
        {
          title: "User Support, IT Intern",
          company: "Nigerian Communications Commission (NCC)",
          company_url: "https://www.ncc.gov.ng/",
          logo_path: "https://www.ncc.gov.ng/images/logo.png",
          duration: "2023",
          location: "FCT, Abuja, Nigeria",
          description:
            "Delivered first-line help desk support to users via hotline. Performed remote troubleshooting and setup of office equipment. Maintained IT assets and performed basic installations of hardware and software.",
          color: "#006400",
        },
        {
          title: "User Support, IT Intern",
          company: "Merciful Computer Centre",
          company_url: "",
          logo_path: "https://placehold.co/80x80?text=MCC",
          duration: "2011 - 2020",
          location: "Oyo, Oyo State, Nigeria",
          description:
            "Created and edited official documents and correspondences. Provided computer training and user support on basic hardware/software issues. Oversaw office IT equipment maintenance and administrative assistance.",
          color: "#8B4513",
        },
      ],
    },
  ],
};

// Projects Page
const projects = {
  title: "Projects",
  subtitle: "My Recent Works",
  projects: [
    {
      title: "Language Translator",
      description:
        "A web application for translating text between multiple languages, built with modern web technologies.",
      url: "https://language-translator-pi-murex.vercel.app/",
      logo_path: "https://placehold.co/80x80?text=Translator",
      technologies: "React, JavaScript, HTML, CSS",
      color: "#007BFF",
    },
    {
      title: "Bank App",
      description:
        "A web-based banking application with features for account management and transactions.",
      url: "https://web-bank-app-rust.vercel.app/",
      logo_path: "https://placehold.co/80x80?text=Bank",
      technologies: "React, JavaScript, HTML, CSS",
      color: "#28A745",
    },
    {
      title: "IP Tracker App",
      description:
        "An application to track IP addresses and display geolocation information.",
      url: "https://ip-tracker-new-mu.vercel.app/",
      logo_path: "https://placehold.co/80x80?text=IP+Tracker",
      technologies: "React, JavaScript, HTML, CSS",
      color: "#FFC107",
    },
    {
      title: "Finance Tracker",
      description:
        "A web application for tracking personal finances and budgeting.",
      url: "https://finance-tracker-eight-omega.vercel.app/",
      logo_path: "https://placehold.co/80x80?text=Finance",
      technologies: "React, JavaScript, HTML, CSS",
      color: "#DC3545",
    },
    {
      title: "Weather App",
      description:
        "A web application for displaying real-time weather information for various locations.",
      url: "https://weather-app-theta-ebon-69.vercel.app/",
      logo_path: "https://placehold.co/80x80?text=Weather",
      technologies: "React, JavaScript, HTML, CSS",
      color: "#17A2B8",
    },
  ],
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  degrees,
  certifications,
  experience,
  projects,
};