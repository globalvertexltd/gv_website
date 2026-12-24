import type { MobileApp } from "@/types";

export const appCategories = [
  "All",
  "Education & Games",
  "Health & Fitness",
  "Communication",
] as const;

export const apps: MobileApp[] = [
  {
    id: "number-ninjas",
    name: "Number Ninjas",
    category: "Education & Games",
    regions: ["UK", "US", "India", "EU"],
    description:
      "Fast-paced mental maths and number mastery app designed to build speed, accuracy, and daily problem-solving confidence.",
    gradient: "from-amber-500 to-orange-600",
    icon: "star",
  },
  {
    id: "fitvertex",
    name: "FitVertex",
    category: "Health & Fitness",
    regions: ["UK", "US", "India", "EU"],
    description:
      "Precision workout planner, activity tracker, and daily wellness companion with clean progress analytics and personalised routines.",
    gradient: "from-emerald-500 to-teal-600",
    icon: "pulse",
  },
  {
    id: "talk-vertex",
    name: "Talk Vertex",
    category: "Communication",
    regions: ["UK", "US", "India", "EU"],
    description:
      "Streamlined voice and messaging platform engineered for clear real-time conversations and effortless global communication.",
    gradient: "from-blue-600 to-indigo-600",
    icon: "chat",
  },
];

export const appNames = apps.map((a) => a.name);
