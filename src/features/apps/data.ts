import type { MobileApp } from "@/types";

export const appCategories = [
  "All",
  "Productivity",
  "Education & Games",
  "Health & Fitness",
  "Communication",
] as const;

export const apps: MobileApp[] = [
  {
    id: "remindme",
    name: "RemindMe",
    category: "Productivity",
    regions: ["UK", "US", "India"],
    description:
      "Reminder and to-do app with real alarms, repeating tasks, subtasks and snooze. No account needed: reminders stay on your phone, with optional backup to your own Google Drive.",
    gradient: "from-green-600 to-green-800",
    icon: "bell",
    status: "Completed",
    androidOnly: true,
    // Fixed addresses: the app itself opens these pages.
    legal: { privacyHref: "/privacy/mobile-app/remindme", termsHref: "/reminders/terms.html" },
    // Change `live` to true once the app is published. This shows the Google Play button.
    googlePlay: {
      url: "https://play.google.com/store/apps/details?id=uk.co.globalvertex.reminders",
      live: false,
    },
  },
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
