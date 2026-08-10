import { useEffect, useState } from "react";
import "./App.css";
import CurrencyConverter from "./components/converter/CurrencyConverter";
import Dashboard from "./components/dashboard/Dashboard";
import Header from "./components/header/Header";
import { updateFavorites } from "./utils/favorites";
import type { ConversionLogItem, FavoritePair } from "./types/currency";

function App() {
  const [conversionLogs, setConversionLogs] = useState<ConversionLogItem[]>(
    () => {
      const storedConversionLogs = localStorage.getItem("conversionLogs");

      try {
        return storedConversionLogs ? JSON.parse(storedConversionLogs) : [];
      } catch {
        return [];
      }
    },
  );
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [receiveCurrency, setReceiveCurrency] = useState("EUR");
  const [favorites, setFavorites] = useState<FavoritePair[]>(() => {
    const storedFavorites = localStorage.getItem("favorites");

    try {
      return storedFavorites ? JSON.parse(storedFavorites) : [];
    } catch {
      return [];
    }
  });
  const [sendAmount, setSendAmount] = useState("1000");
  const toggleFavorite = (baseCurrency: string, quoteCurrency: string) => {
    setFavorites((current) =>
      updateFavorites(current, baseCurrency, quoteCurrency),
    );
  };
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("conversionLogs", JSON.stringify(conversionLogs));
  }, [conversionLogs]);
  const addConversionLog = (
    selectedCurrency: string,
    receiveCurrency: string,
    sendAmount: string,
    receiveAmount: string,
  ) => {
    const newLog: ConversionLogItem = {
      id: crypto.randomUUID(),
      selectedCurrency,
      receiveCurrency,
      sendAmount,
      receiveAmount,
      createdAt: new Date().toISOString(),
    };

    setConversionLogs((current) => [newLog, ...current]);
  };
  const clearConversionLogs = () => {
    setConversionLogs([]);
  };
  const deleteConversionLog = (id: string) => {
    setConversionLogs((current) => current.filter((log) => log.id !== id));
  };
  return (
    <>
      <Header />

      <main className="bg-neutral-900">
        <div className="mx-auto w-full max-w-[1100px] px-8">
          <CurrencyConverter
            selectedCurrency={selectedCurrency}
            setSelectedCurrency={setSelectedCurrency}
            receiveCurrency={receiveCurrency}
            setReceiveCurrency={setReceiveCurrency}
            sendAmount={sendAmount}
            setSendAmount={setSendAmount}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            addConversionLog={addConversionLog}
          />
          <Dashboard
            selectedCurrency={selectedCurrency}
            receiveCurrency={receiveCurrency}
            sendAmount={sendAmount}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            conversionLogs={conversionLogs}
            clearConversionLogs={clearConversionLogs}
            deleteConversionLog={deleteConversionLog}
          />
        </div>
      </main>
    </>
  );
}

export default App;
