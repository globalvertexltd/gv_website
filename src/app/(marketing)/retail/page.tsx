import type { Metadata } from "next";
import { DivisionPage } from "@/features/divisions/components/DivisionPage";

export const metadata: Metadata = {
  title: "Online Retail",
  description:
    "Global Vertex Ltd online retail: lifestyle goods and custom-printed products sold online in the UK.",
  alternates: { canonical: "/retail" },
};

export default function RetailPage() {
  return <DivisionPage id="retail" statusText="Store In Progress" />;
}
