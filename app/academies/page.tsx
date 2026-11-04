import type { Metadata } from "next";
import AcademiesView from "@/components/academies/AcademiesView";

export const metadata: Metadata = {
  title: "Academies",
  description:
    "Browse Strategien Sports academies by sport and location, with directions and contact details.",
};

export default function AcademiesPage() {
  return <AcademiesView />;
}
