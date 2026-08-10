import iconArrow from "../../assets/images/icon-arrow-right.svg";
import starIcon from "../../assets/images/icon-star-filled.svg";

import { useHistoricalRates } from "../../hooks/useExchangeRates";
import type { FavoriteCardProps } from "../../types/currency";
import { calculateHistoryStats, getPastDate } from "../../utils/date";
function FavoriteCard({
  baseCurrency,
  quoteCurrency,
  onRemove,
}: FavoriteCardProps) {
  const fromDate = getPastDate({ months: 3 });
  const { data, isPending, isError, error } = useHistoricalRates(
    fromDate,
    baseCurrency,
    quoteCurrency,
  );
  if (isPending) {
    return <p>Loading currencies</p>;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }
  const stats = calculateHistoryStats(data);
  const last = stats.find((item) => item.name === "last");
  const percentChange = stats.find((item) => item.name === "% change");

  return (
    <div className="compareCard ">
      <div className="flex items-center gap-2">
        <h1>{baseCurrency}</h1>
        <img src={iconArrow} alt="" />
        <h1>{quoteCurrency}</h1>
      </div>

      <div className="flex items-center gap-4">
        {percentChange?.isPositive ? (
          <div className=" flex flex-col align-middle">
            <span>{last?.value}</span>
            <div className="flex  items-center gap-1">
              <svg
                className=" rotate-180"
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                fill="none"
                viewBox="0 0 12 12">
                <path
                  fill="#42eb05"
                  d="M2.988 4.02h6.024c.422 0 .633.515.328.82l-3 3a.48.48 0 0 1-.68 0l-3-3c-.304-.305-.093-.82.328-.82"
                />
              </svg>
              <h1 className="text-green-500 textPreset6">
                {percentChange?.value}
              </h1>
            </div>
          </div>
        ) : (
          <div className="flex flex-col align-middle">
            <span>{last?.value}</span>
            <div className="flex  items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                fill="none"
                viewBox="0 0 12 12">
                <path
                  fill="#FF4141"
                  d="M2.988 4.02h6.024c.422 0 .633.515.328.82l-3 3a.48.48 0 0 1-.68 0l-3-3c-.304-.305-.093-.82.328-.82"
                />
              </svg>
              <h1 className="text-red-500 textPreset6 align-middle">
                {percentChange?.value}
              </h1>
            </div>
          </div>
        )}
        <button
          className=" border-lime-500 border-2 rounded-sm p-2"
          onClick={() => onRemove()}>
          <img src={starIcon} alt="" />
        </button>
      </div>
    </div>
  );
}

export default FavoriteCard;
