import type { DashboardTab, DashboardTabsProps } from "../../types/currency";

function DashboardTabs({
  activeTab,
  setActiveTab,
  favorites,
  conversionLogs,
}: DashboardTabsProps) {
  const tabs: DashboardTab[] = ["history", "compare", "favorites", "log"];
  const favoritesCount = favorites.length;
  const conversionLogsCount = conversionLogs.length;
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
          {tab === "favorites" && (
            <span className="ml-2 rounded-full bg-lime-800 px-2 py-0.5 text-xs text-lime-500 ">
              {favoritesCount}
            </span>
          )}
          {tab === "log" && (
            <span className="ml-2 rounded-full bg-lime-800 px-2 py-0.5 text-xs text-lime-500 ">
              {conversionLogsCount}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export default DashboardTabs;
