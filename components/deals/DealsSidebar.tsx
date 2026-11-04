"use client";

export type DealTab = "equipment" | "merchandise" | "facilities";

interface TabDef {
  id: DealTab;
  label: string;
  icon: string;
}

const TABS: TabDef[] = [
  {
    id: "equipment",
    label: "Sports Equipment",
    icon: "/deals/equipment.svg"
  },
  {
    id: "merchandise",
    label: "Merchandise",
    icon: "/deals/merch.svg"
  },
  {
    id: "facilities",
    label: "Sports Facility Construction",
    icon: "/deals/construction.svg"
  },
];

/**
 * Deals sidebar with 2 tabs. Behaves like the Academies SportSidebar: a single
 * left vertical tab list on all breakpoints — icon-only below `sm`, icon+label
 * from `sm` up. Pinning is handled by the parent <aside> in DealsView.
 * Fully controlled by parent tab state.
 */
export default function DealsSidebar({
  active,
  onSelect,
}: {
  active: DealTab;
  onSelect: (tab: DealTab) => void;
}) {
  return (
    <nav aria-label="Deals categories">
      <div
        role="tablist"
        aria-label="Deals categories"
        aria-orientation="vertical"
        className="space-y-1"
      >
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelect(tab.id)}
              aria-label={tab.label}
              title={tab.label}
              className={`flex w-full items-center justify-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm font-medium transition-colors sm:justify-start sm:px-3 ${isActive
                ? "bg-accent text-white"
                : "text-content-muted hover:bg-surface hover:text-content"
                }`}
            >
              <span
                aria-hidden="true"
                className="inline-block h-5 w-5 shrink-0 bg-current"
                style={{
                  maskImage: `url(${tab.icon})`,
                  WebkitMaskImage: `url(${tab.icon})`,
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                }}
              />
              <span className="hidden truncate sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
