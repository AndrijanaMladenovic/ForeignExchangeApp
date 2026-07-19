import { useState } from "react";
import "./App.css";
import CurrencyConverter from "./components/converter/CurrencyConverter";
import Dashboard from "./components/dashboard/Dashboard";
import Header from "./components/header/Header";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();
function App() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [receiveCurrency, setReceiveCurrency] = useState("EUR");
  return (
    <QueryClientProvider client={queryClient}>
      <Header />

      <main className="bg-neutral-900">
        <div className="mx-auto w-full max-w-[1100px] px-8">
          <CurrencyConverter
            selectedCurrency={selectedCurrency}
            setSelectedCurrency={setSelectedCurrency}
            receiveCurrency={receiveCurrency}
            setReceiveCurrency={setReceiveCurrency}
          />
          <Dashboard
            selectedCurrency={selectedCurrency}
            receiveCurrency={receiveCurrency}
          />
        </div>
      </main>
    </QueryClientProvider>
  );
}

export default App;
