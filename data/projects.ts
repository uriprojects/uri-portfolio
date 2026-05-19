export interface Project {
  name: string;
  url: string;
  tagline: string;
}

export const projects: Project[] = [
  {
    name: "Highlight Journal",
    url: "#",
    tagline:
      "Your highlights, remembered. A browser extension that turns reading into a personal knowledge base — powered by LLM tagging and context.",
  },
  {
    name: "Article Reading Assistant",
    url: "#",
    tagline:
      "No more tab-switching to Google. An AI reading layer that defines every term inline, grounded in the article itself.",
  },
];
