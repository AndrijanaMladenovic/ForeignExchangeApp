import { useState } from "react";
import DashboardTabs from "./DashboardTabs";
import type {
  CurrencyPairProps,
  CurrencyPairWithAmountProps,
  DashboardTab,
} from "../../types/currency";
import HistoryView from "./HistoryView";
import CompareView from "./CompareView";
import FavoritesView from "./FavoritesView";
import ConversionLogView from "./ConversionLogView";

function Dashboard({
  selectedCurrency,
  receiveCurrency,
  sendAmount,
}: CurrencyPairWithAmountProps) {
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
      {activeTab === "compare" && (
        <CompareView
          selectedCurrency={selectedCurrency}
          sendAmount={sendAmount}
          receiveCurrency={receiveCurrency}
        />
      )}
      {activeTab === "favorites" && <FavoritesView />}
      {activeTab === "log" && <ConversionLogView />}
    </div>
  );
}

export default Dashboard;
