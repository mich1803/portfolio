import type { PagesConfig } from "../types";

export const PAGES: PagesConfig = {
    home: {
        title: "About Me",
        subtitle: "",
        isActive: true,
    },
    blog: {
        title: "Blog",
        subtitle: "Research notes, experiments, and articles on mathematics and artificial intelligence.",
        isActive: true,
    },
    publications: {
        title: "Publications",
        subtitle: "Research papers, posters, and talks from scientific conferences.",
        isActive: true,
    },
    projects: {
        title: "Projects",
        subtitle: "Selected university, research, and machine learning projects.",
        isActive: true,
    },
    cv: {
        title: "Curriculum Vitae",
        subtitle: "Academic and professional history.",
        isActive: true,
    },
};
