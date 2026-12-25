export type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  href: string;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "AlgoRhythm",
    category: "Web Development",
    description:
      "Student Study Planner. A browser-based academic productivity tool for organizing study tasks, tracking progress, and managing deadlines. Built with a focus on simplicity and usability.",
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    href: "https://github.com/im-riyad/algorhythm",
  },
  {
    number: "02",
    title: "QuickBite",
    category: "Java Development",
    description:
      "A console-based restaurant management application developed in Java, exploring object-oriented programming and fundamental application logic.",
    technologies: ["Java", "OOP", "Console Application"],
    href: "https://github.com/im-riyad/QuickBite",
  },
];