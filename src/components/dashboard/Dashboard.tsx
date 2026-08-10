import { useState } from "react";
import DashboardTabs from "./DashboardTabs";
import type {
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
  favorites,
  toggleFavorite,
  conversionLogs,
  clearConversionLogs,
  deleteConversionLog,
}: CurrencyPairWithAmountProps) {
  const [activeTab, setActiveTab] = useState<DashboardTab>("history");

  return (
    <div>
      <DashboardTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        favorites={favorites}
        conversionLogs={conversionLogs}
      />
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
          toggleFavorite={toggleFavorite}
          favorites={favorites}
        />
      )}
      {activeTab === "favorites" && (
        <FavoritesView favorites={favorites} toggleFavorite={toggleFavorite} />
      )}
      {activeTab === "log" && (
        <ConversionLogView
          deleteConversionLog={deleteConversionLog}
          clearConversionLogs={clearConversionLogs}
          conversionLogs={conversionLogs}
        />
      )}
    </div>
  );
}

export default Dashboard;
