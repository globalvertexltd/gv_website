import type { Metadata } from "next";
import { DivisionPage } from "@/features/divisions/components/DivisionPage";

export const metadata: Metadata = {
  title: "Website Development",
  description:
    "Website development by Global Vertex Ltd: business websites, e-commerce storefronts and web applications.",
  alternates: { canonical: "/websites" },
};

export default function WebsitesPage() {
  return <DivisionPage id="websites" statusText="All Websites In Progress" />;
}
