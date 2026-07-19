import type { DashboardTab, DashboardTabsProps } from "../../types/currency";

function DashboardTabs({ activeTab, setActiveTab }: DashboardTabsProps) {
  const tabs: DashboardTab[] = ["history", "compare", "favorites", "log"];
  return (
    <div className="dashboardContainer">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={
            activeTab === tab
              ? "dashboardButton border-b-2 border-green-500"
              : "dashboardButton"
          }>
          {tab}
        </button>
      ))}
    </div>
  );
}

export default DashboardTabs;
