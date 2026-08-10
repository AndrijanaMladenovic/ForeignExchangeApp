import { useState } from "react";
import { useCurrencies, useExchangeRates } from "../../hooks/useExchangeRates";
import CurrencyCard from "./CurrencyCard";
import iconExchange from "../../assets/images/icon-exchange.svg";
import ConversionSummary from "./ConversionSummary";
import type { CurrencyStateProps } from "../../types/currency";

function CurrencyConverter({
  selectedCurrency,
  setSelectedCurrency,
  receiveCurrency,
  setReceiveCurrency,
  sendAmount,
  setSendAmount,
  toggleFavorite,
  addConversionLog,
}: CurrencyStateProps) {
  const {
    data: rates = [],
    isPending: isRatesPending,
    isError: isRatesError,
    error: ratesError,
  } = useExchangeRates(selectedCurrency);
  const {
    data: currencies = [],
    isPending: isCurrenciesPending,
    isError: isCurrenciesError,
    error: currenciesError,
  } = useCurrencies();

  const [isOpen, setIsOpen] = useState(false);
  const [isReceiveOpen, setIsReceiveOpen] = useState(false);
  if (isRatesPending || isCurrenciesPending) {
    return <p>Loading currencies</p>;
  }

  if (isRatesError) {
    return <p>{ratesError.message}</p>;
  }

  if (isCurrenciesError) {
    return <p>{currenciesError.message}</p>;
  }
  const selectedRate = rates.find(
    (item) => item.quote === receiveCurrency,
  )?.rate;

  const receiveAmount = selectedRate
    ? (Number(sendAmount) * selectedRate).toFixed(2)
    : "0";

  const handleExchange = () => {
    setSelectedCurrency(receiveCurrency);
    setReceiveCurrency(selectedCurrency);
  };

  return (
    <div className="currencyContainer">
      <h1>Check the rate</h1>
      <div className="currencyCardContainer">
        <CurrencyCard
          label="SEND"
          currency={selectedCurrency}
          amount={sendAmount}
          isOpen={isOpen}
          data={currencies}
          editable
          onToggle={() => setIsOpen((prev) => !prev)}
          onSelect={(currency) => {
            setSelectedCurrency(currency);
            setIsOpen(false);
          }}
          onAmountChange={setSendAmount}
        />
        <button
          onClick={handleExchange}
          className="border bg-neutral-600 border-neutral-500  rounded-2xl p-5 flex justify-center">
          <img src={iconExchange} alt="exchange" />
        </button>

        <CurrencyCard
          label="RECEIVE"
          currency={receiveCurrency}
          amount={receiveAmount}
          editable={false}
          isOpen={isReceiveOpen}
          data={currencies}
          onToggle={() => setIsReceiveOpen((prev) => !prev)}
          onSelect={(currency) => {
            setReceiveCurrency(currency);
            setIsReceiveOpen(false);
          }}
        />
        <ConversionSummary
          selectedCurrency={selectedCurrency}
          receiveCurrency={receiveCurrency}
          receiveAmount={receiveAmount}
          toggleFavorite={toggleFavorite}
          sendAmount={sendAmount}
          addConversionLog={addConversionLog}
          selectedRate={selectedRate}
        />
      </div>
    </div>
  );
}

export default CurrencyConverter;
