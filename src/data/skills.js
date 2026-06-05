import {
  SiNextdotjs,
  SiVuedotjs,
  SiVuetify,
  SiChartdotjs,
  SiMysql,
  SiDocker,
  SiPostman,
  SiCanva,
} from "react-icons/si";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaJava,
  FaFigma,
  FaFileWord,
  FaFileExcel,
  FaFilePowerpoint,
} from "react-icons/fa";

import { TbBrandCSharp, TbBrandVscode } from "react-icons/tb";

export const skillCategories = [
  {
    title: "Information Systems & Business",
    glow: "from-cyan-500/20 to-blue-500/10",
    skills: [
      { name: "Information Systems", text: "IS" },
      { name: "Business Systems", text: "BS" },
      { name: "Database Management", text: "DB" },
      { name: "System Analysis", text: "SA" },
      { name: "Documentation", text: "DOC" },
      { name: "Project Coordination", text: "PC" },
    ],
  },

  {
    title: "Web Development",
    glow: "from-purple-500/20 to-pink-500/10",
    skills: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "JavaScript", icon: FaJs },
      { name: "React", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Vue.js", icon: SiVuedotjs },
      { name: "Vuetify", icon: SiVuetify },
    ],
  },

  {
    title: "Data & Reporting",
    glow: "from-pink-500/20 to-purple-500/10",
    skills: [
      { name: "SQL", icon: SiMysql },
      { name: "Power BI", text: "BI" },
      { name: "Chart.js", icon: SiChartdotjs },
      { name: "Dashboard Design", text: "DD" },
      { name: "Data Analysis", text: "DA" },
      { name: "Reporting", text: "REP" },
    ],
  },

  {
    title: "Programming & Tools",
    glow: "from-indigo-500/20 to-purple-500/10",
    skills: [
      { name: "Java", icon: FaJava },
      { name: "C#", icon: TbBrandCSharp },
      { name: "Docker", icon: SiDocker },
      { name: "Postman", icon: SiPostman },
      { name: "VS Code", icon: TbBrandVscode },
      { name: "REST API", text: "API" },
    ],
  },

  {
    title: "UI/UX & Digital Design",
    glow: "from-orange-500/20 to-pink-500/10",
    skills: [
      { name: "Figma", icon: FaFigma },
      { name: "Canva", icon: SiCanva },
      { name: "Adobe Illustrator", text: "AI" },
      { name: "Wireframing", text: "WF" },
      { name: "Responsive Design", text: "RD" },
      { name: "UX Design", text: "UX" },
    ],
  },

  {
    title: "Office & Productivity",
    glow: "from-green-500/20 to-cyan-500/10",
    skills: [
      { name: "Microsoft Word", icon: FaFileWord },
      { name: "Microsoft Excel", icon: FaFileExcel },
      { name: "Microsoft PowerPoint", icon: FaFilePowerpoint },
      { name: "Report Writing", text: "RW" },
      { name: "Presentation", text: "PPT" },
      { name: "Data Entry", text: "DE" },
    ],
  },

  {
    title: "Professional Skills",
    glow: "from-yellow-500/20 to-orange-500/10",
    skills: [
      { name: "Problem Solving", text: "PS" },
      { name: "Analytical Thinking", text: "AT" },
      { name: "Communication", text: "COM" },
      { name: "Teamwork", text: "TW" },
      { name: "Adaptability", text: "AD" },
      { name: "Continuous Learning", text: "CL" },
    ],
  },
];