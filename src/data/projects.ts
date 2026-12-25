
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
    title: "Student Study Planner",
    category: "Web Development",
    description:
      "A browser-based study planner designed to organize academic tasks, track progress, and manage study schedules.",
    technologies: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/im-riyad",
  },
];
