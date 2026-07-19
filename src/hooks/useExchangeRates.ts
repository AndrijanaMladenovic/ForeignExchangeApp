
import { useQuery } from "@tanstack/react-query";
import { getHistoricalRates, getLatestRates } from "../services/currencyApi";


export function useExchangeRates(baseCurrency: string) {
  return useQuery({
    queryKey: ["exchange-rates", baseCurrency],
    queryFn: () => getLatestRates(baseCurrency),
    staleTime: 1000 * 60 * 60,
  });
}

export function useHistoricalRates(
  fromDate: string,
  baseCurrency: string,
  quoteCurrency: string,
) {
  return useQuery(
    {
    queryKey: [
      "historical-rates",
      fromDate,
      baseCurrency,
      quoteCurrency,
    ],
    queryFn: () =>
      getHistoricalRates({
        fromDate,
        baseCurrency,
        quoteCurrency,}
      ),
  });
}