import { useCurrencies, useExchangeRates } from "../../hooks/useExchangeRates";
import type {
  Currency,
  CurrencyPairWithAmountProps,
} from "../../types/currency";
import starFilled from "../../assets/images/icon-star-filled.svg";
import emptyStar from "../../assets/images/icon-star.svg";
function CompareView({
  selectedCurrency,
  favorites,
  sendAmount,
  toggleFavorite,
}: CurrencyPairWithAmountProps) {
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
  if (isRatesPending || isCurrenciesPending) {
    return <p>Loading currencies</p>;
  }

  if (isRatesError) {
    return <p>{ratesError.message}</p>;
  }

  if (isCurrenciesError) {
    return <p>{currenciesError.message}</p>;
  }

  return (
    <div className="compareContainer">
      <h1 className="textPreset4 uppercase text-neutral-200">
        multi-currency {sendAmount} from
        {selectedCurrency}
      </h1>
      {currencies.map((item: Currency) => {
        const isFavorite = favorites.some(
          (favorite) =>
            favorite.baseCurrency === selectedCurrency &&
            favorite.quoteCurrency === item.iso_code,
        );
        const rate = rates.find(
          (rateItem) => rateItem.quote === item.iso_code,
        )?.rate;

        const convertedAmount = rate
          ? (Number(sendAmount) * rate).toFixed(2)
          : "Rate unavailable";
        return (
          <div className="compareCard" key={item.iso_code}>
            <div className="flex items-center gap-2">
              <img
                className="h-6 w-6 rounded-full object-cover"
                src={`https://purecatamphetamine.github.io/country-flag-icons/1x1/${item.iso_code.slice(
                  0,
                  2,
                )}.svg`}
                alt="country flag"
              />
              <div>
                <h1>{item.iso_code}</h1> <span>{item.name}</span>
                <span> @{rate}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col gap-2">
                <span>{convertedAmount}</span>
                <span> @{rate?.toFixed(4)}</span>
              </div>
              <button
                onClick={() => toggleFavorite(selectedCurrency, item.iso_code)}>
                {isFavorite ? (
                  <img src={starFilled} alt="" />
                ) : (
                  <img src={emptyStar} alt="" />
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CompareView;
