import axios from "axios";
import type { ExchangeRate, ExchangeRateHistory } from "../types/currency";

const currencyApi = axios.create({
  baseURL: "https://api.frankfurter.dev/v2",
});

export const getLatestRates = async (
  baseCurrency: string,
): Promise<ExchangeRate[]> => {
  const response = await currencyApi.get<ExchangeRate[]>("/rates", {
    params: {
      base: baseCurrency,
      quotes:
        "EUR,GBP,JPY,CHF,CAD,AUD,NZD,CNY,HKD,SGD,SEK,NOK,DKK,PLN,CZK,HUF,RON,RSD,TRY,BRL,MXN,ZAR,INR,KRW,USD",
    },
  });

  return response.data;
};

export const getHistoricalRates = async({fromDate,baseCurrency,quoteCurrency }:ExchangeRateHistory)=>{
  const response = await currencyApi.get<ExchangeRate[]>("/rates",{
    params:{
     from:fromDate,
     base:baseCurrency,
     quotes:quoteCurrency

    }
  })
  return response.data
}