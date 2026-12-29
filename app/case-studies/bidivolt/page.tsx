import { notFound } from "next/navigation";
import { flags } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import ProjectCaseStudy from "@/components/case-study/ProjectCaseStudy";
import { bidivolt } from "../data";

export const metadata = pageMetadata(
  "BidiVolt: Bidirectional Charger Ordering Case Study | RakaVolt",
  "How RakaVolt automated bidirectional EV charger orders from survey to install, with a home check and DNSP approval gate before anything ships.",
  "/case-studies/bidivolt",
);

export default function BidiVoltCaseStudy() {
  if (!flags.showProof) notFound();
  return <ProjectCaseStudy cs={bidivolt} />;
}
