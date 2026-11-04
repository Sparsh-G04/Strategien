"use client";

import { useState } from "react";
import dealsData from "@/data/deals.json";
import SectionHeading from "@/components/shared/SectionHeading";
import DealsSidebar, { type DealTab } from "./DealsSidebar";
import ProductGrid, { type Product } from "./ProductGrid";

interface DealsData {
  equipment: Product[];
  merchandise: Product[];
  facilities: Product[];
}

const DATA = dealsData as DealsData;

const TAB_HEADINGS: Record<DealTab, string> = {
  equipment: "Sports Equipment",
  merchandise: "Merchandise",
  facilities: "Sports Facility Construction",
};

/** Deals In page: sidebar tabs swap the product grid client-side. */
export default function DealsView() {
  const [tab, setTab] = useState<DealTab>("equipment");
  const products = DATA[tab];

  return (
    <div className="container-page py-8 lg:py-12">
      <SectionHeading
        title="Deals In"
        subtitle="Shop sports equipment, Strategien academy merchandise and Sports Facility Construction."
        as="h1"
      />

      <div className="mt-8 grid grid-cols-[auto_1fr] gap-4 sm:grid-cols-[240px_1fr] sm:gap-8">
        {/* Sidebar — pinned below the navbar; stays put while content scrolls,
            then releases when the footer arrives (same as Academies). */}
        <aside className="sticky top-16 self-start pt-2">
          <DealsSidebar active={tab} onSelect={setTab} />
        </aside>

        <div className="min-w-0">
          <h2 className="mb-6 text-xl font-bold text-content">
            {TAB_HEADINGS[tab]}
          </h2>
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}
