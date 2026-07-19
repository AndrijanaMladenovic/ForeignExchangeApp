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
          receiveAmount={selectedRate?.toFixed(2) ?? "0"}
        />
      </div>

      {/* <div className="p-5 bg-neutral-700 flex items-center gap-10">
        <div className="border h-[118px] bg-neutral-600 border-neutral-500 rounded-2xl flex items-center justify-between p-5">
          <div>
            <h1 className="text-white">SEND</h1>
            <span className="text-white  text-5xl">1,000</span>
          </div>

          <div className="relative border-neutral-400 rounded-2xl bg-neutral-500 p-2">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex items-center gap-2 text-white">
              <img
                className="h-6 w-6 rounded-full object-cover"
                src={`https://purecatamphetamine.github.io/country-flag-icons/1x1/${selectedCurrency.slice(
                  0,
                  2,
                )}.svg`}
                alt=""
              />

              <span>{selectedCurrency}</span>
              <img src={iconChevron} alt="" />
            </button>

            {isOpen && (
              <div className="absolute top-full z-10 bg-neutral-600">
                {data.map((item) => (
                  <button
                    key={item.quote}
                    type="button"
                    onClick={() => {
                      setSelectedCurrency(item.quote);
                      setIsOpen(false);
                    }}
                    className="flex w-full items-center gap-2 p-2 text-white">
                    <img
                      className="h-6 w-6 rounded-full object-cover"
                      src={`https://purecatamphetamine.github.io/country-flag-icons/1x1/${item.quote.slice(
                        0,
                        2,
                      )}.svg`}
                      alt="country fleg"
                    />

                    <span>{item.quote}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="border bg-neutral-600 border-neutral-500  rounded-2xl p-5">
          <img src={iconExchange} alt="" />
        </div>
        {/*  drugi convertor */}
      {/* <div className="border h-[118px] bg-neutral-600 border-neutral-500 rounded-2xl flex items-center justify-between p-5">
          <div>
            <h1 className="text-white">RECEIVE</h1>
            <span className="text-green-500  text-5xl">1,000</span>
          </div>

          <div className="relative border-neutral-400 rounded-2xl bg-neutral-500 p-6">
            <button
              type="button"
              onClick={() => setIsReceiveOpen((prev) => !prev)}
              className="flex items-center gap-2 text-white">
              <img
                className="h-6 w-6 rounded-full object-cover"
                src={`https://purecatamphetamine.github.io/country-flag-icons/1x1/${receiveCurrency.slice(
                  0,
                  2,
                )}.svg`}
                alt=""
              />

              <span>{receiveCurrency}</span>
              <img src={iconChevron} alt="" />
            </button>

            {isReceiveOpen && (
              <div className="absolute top-full z-10 bg-neutral-600">
                {data.map((item) => (
                  <button
                    key={item.quote}
                    type="button"
                    onClick={() => {
                      setReceiveCurrency(item.quote);
                      setIsReceiveOpen(false);
                    }}
                    className="flex w-full items-center gap-2 p-2 text-white">
                    <img
                      className="h-6 w-6 rounded-full object-cover"
                      src={`https://purecatamphetamine.github.io/country-flag-icons/1x1/${item.quote.slice(
                        0,
                        2,
                      )}.svg`}
                      alt="country fleg"
                    />

                    <span>{item.quote}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default CurrencyConverter;
