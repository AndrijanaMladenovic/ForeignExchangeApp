import { useState } from "react";
import DashboardTabs from "./DashboardTabs";
import type { CurrencyPairProps, DashboardTab } from "../../types/currency";
import HistoryView from "./HistoryView";
import CompareView from "./CompareView";
import FavoritesView from "./FavoritesView";
import ConversionLogView from "./ConversionLogView";

function Dashboard({ selectedCurrency, receiveCurrency }: CurrencyPairProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>("history");
  return (
    <div>
      <DashboardTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === "history" && (
        <HistoryView
          selectedCurrency={selectedCurrency}
          receiveCurrency={receiveCurrency}
        />
      )}
      {activeTab === "compare" && <CompareView />}
      {activeTab === "favorites" && <FavoritesView />}
      {activeTab === "log" && <ConversionLogView />}
    </div>
  );
}

export default Dashboard;
