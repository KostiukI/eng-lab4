import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  site: {
    title: "Household Inventory Management System",
  },
  basePath: "/eng-lab4",
  redirects: [{ from: "/", to: "/introduction" }],
  navigation: [
    {
      type: "category",
      label: "Specification",
      icon: "book",
      items: [
        "/introduction",
        "/overall-description",
        "/functional-requirements",
        "/non-functional-requirements",
        "/interface-requirements",
        "/use-cases",
        "/development-plan",
        "/acceptance",
      ],
    },
    {
      type: "category",
      label: "Appendices",
      icon: "clipboard-list",
      items: ["/traceability", "/standards-mapping"],
    },
  ],
  theme: {
    light: {
      primary: "217 91% 50%",
      primaryForeground: "210 40% 98%",
    },
    dark: {
      primary: "217 91% 60%",
      primaryForeground: "210 40% 98%",
    },
  },
  metadata: {
    title: "Household Inventory Management System. Technical Specification",
    description:
      "Technical specification (terms of reference) for the Household Inventory Management System: requirements, use case model, development plan and acceptance criteria.",
  },
};

export default config;
