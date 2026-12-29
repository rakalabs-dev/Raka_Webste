import { notFound } from "next/navigation";
import { flags } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import ProjectCaseStudy from "@/components/case-study/ProjectCaseStudy";
import { autovolt } from "../data";

export const metadata = pageMetadata(
  "AutoVolt: EV Survey Quoting Case Study | RakaVolt",
  "How RakaVolt turned an online EV charger purchase into one guided, automated journey: home survey, three-option quote, payment, delivery and installation.",
  "/case-studies/autovolt",
);

export default function AutoVoltCaseStudy() {
  if (!flags.showProof) notFound();
  return <ProjectCaseStudy cs={autovolt} />;
}
