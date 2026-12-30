import { notFound } from "next/navigation";
import { flags } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import ProjectCaseStudy from "@/components/case-study/ProjectCaseStudy";
import { partnervolt } from "../data";

export const metadata = pageMetadata(
  "PartnerVolt: Partner-Led Charger Sales Case Study | RakaVolt",
  "How RakaVolt automated EV charger sales through partner businesses, from an on-site survey to installation, with zero-dollar record invoices for clear weekly partner billing.",
  "/case-studies/partnervolt",
);

export default function PartnerVoltCaseStudy() {
  if (!flags.showProof) notFound();
  return <ProjectCaseStudy cs={partnervolt} />;
}
