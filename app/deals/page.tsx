import type { Metadata } from "next";
import DealsView from "@/components/deals/DealsView";

export const metadata: Metadata = {
  title: "Deals In",
  description:
    "Shop sports equipment, Strategien academy merchandise and Sports Facility Construction.",
};

export default function DealsPage() {
  return <DealsView />;
}
