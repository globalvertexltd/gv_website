import type { Metadata } from "next";
import { DivisionPage } from "@/features/divisions/components/DivisionPage";

export const metadata: Metadata = {
  title: "SaaS Products",
  description:
    "SaaS products in progress at Global Vertex Ltd: a Trend Insights Engine and a Print-on-Demand Connector.",
  alternates: { canonical: "/saas" },
};

export default function SaasPage() {
  return <DivisionPage id="saas" statusText="All Products In Progress" />;
}
