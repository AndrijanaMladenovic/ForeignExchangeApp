import { useState } from "react";

import { calculateHistoryStats, getPastDate } from "../../utils/date";
import { useHistoricalRates } from "../../hooks/useExchangeRates";
import type {
  CurrencyPairProps,
  HistoryDateItem,
  TimeRange,
} from "../../types/currency";
import HistoryChart from "./HistoryChart";

function HistoryView({ selectedCurrency, receiveCurrency }: CurrencyPairProps) {
  const historyDate: HistoryDateItem[] = [
    { name: "1D", value: getPastDate({ days: 1 }) },
    { name: "1W", value: getPastDate({ days: 7 }) },
    { name: "1M", value: getPastDate({ months: 1 }) },
    { name: "3M", value: getPastDate({ months: 3 }) },
    { name: "1Y", value: getPastDate({ years: 1 }) },
    { name: "5Y", value: getPastDate({ years: 5 }) },
  ];
  const [activeDate, setActiveDate] = useState<TimeRange>("1M");
  const timeRanges: Record<
    TimeRange,
    { days?: number; months?: number; years?: number }
  > = {
    "1D": { days: 1 },
    "1W": { days: 7 },
    "1M": { months: 1 },
    "3M": { months: 3 },
    "1Y": { years: 1 },
    "5Y": { years: 5 },
  };
  const fromDate = getPastDate(timeRanges[activeDate]);
  const { data, isPending, isError, error } = useHistoricalRates(
    fromDate,
    selectedCurrency,
    receiveCurrency,
  );
  if (isPending) {
    return <p>Loading currencies</p>;
  }
  if (isError) {
    return <p>{error.message}</p>;
  }
  const historyTabs = calculateHistoryStats(data);
  console.log(historyTabs);
  return (
    <>
      <div className="flex gap-10 pt-5 ">
        {historyTabs?.map((tabs) => {
          return (
            <div key={tabs.name} className="historyCard gap-4 flex ">
              <p className=" uppercase text-neutral-50 textPreset4">
                {tabs.name}
              </p>
              <span
                className={
                  tabs.isPositive === true
                    ? "text-green-500"
                    : tabs.isPositive === false
                      ? "text-red-500"
                      : "text-white"
                }>
                {tabs.value}
              </span>
            </div>
          );
        })}
        <div className="flex gap-4 bg-neutral-700 rounded-2xl">
          {historyDate.map((date) => {
            return (
              <button
                className={
                  date.name === activeDate
                    ? "bg-neutral-500 p-3 rounded-b-lg rounded-t-lg "
                    : "bg-transparent p-3"
                }
                onClick={() => setActiveDate(date.name)}
                key={date.value}>
                {date.name}
              </button>
            );
          })}
        </div>
      </div>
      <HistoryChart
        data={data}
        activeDate={activeDate}
        selectedCurrency={selectedCurrency}
        receiveCurrency={receiveCurrency}
      />
    </>
  );
}

export default HistoryView;
