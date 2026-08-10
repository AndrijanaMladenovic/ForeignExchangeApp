import { useExchangeRates } from "../../hooks/useExchangeRates";

function MarketTicker() {
  const { data, isPending, isError, error } = useExchangeRates("USD");
  if (isPending) {
    return <p>Loading currencies</p>;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }
  const tickerRates = [...data, ...data];

  return (
    <div className="flex mt-4 overflow-hidden">
      <div className=" bg-lime-500 p-4 border-r z-10 shrink-0">
        <h1 className="text-neutral-900">EU LIVE MARKETS</h1>
      </div>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track flex w-max">
          {tickerRates.map((item, index) => (
            <div
              className="flex shrink-0 gap-2 border-r bg-neutral-500 p-4"
              key={`${item.base}-${item.quote}-${index}`}>
              <span className="whitespace-nowrap text-neutral-100">
                {item.base}/{item.quote}
              </span>

              <span className="whitespace-nowrap font-bold text-white">
                {item.rate.toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MarketTicker;
