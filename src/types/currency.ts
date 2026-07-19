import type { Dispatch, SetStateAction } from "react";

export type ExchangeRate = {
  date: string;
  base: string;
  quote: string;
  rate: number;
};
export type CurrencyCardProps = {
  label: "SEND" | "RECEIVE";
  currency: string;
  amount: string;
  isOpen: boolean;
  data: Currency[];
  editable: boolean;
  onToggle: () => void;
  onSelect: (currency: string) => void;
  onAmountChange?: (value: string) => void;
};

export type ConversionSummaryProps ={
  selectedCurrency:string,
  receiveCurrency:string,
  receiveAmount? :string
}

export type DashboardTab = "history" | "compare" | "favorites" | "log";

export type DashboardTabsProps = {
  activeTab: DashboardTab;
  setActiveTab: React.Dispatch<React.SetStateAction<DashboardTab>>;
};

export type HistoryTabs={
  name:string,
  value:string,
  isPositive?:boolean
}

export type GetPastDateOptions ={
  days?:number,
  months?:number,
  years?:number,
  name?:string
}
export type CurrencyStateProps = {
  selectedCurrency: string;
  setSelectedCurrency: Dispatch<SetStateAction<string>>;
  receiveCurrency: string;
  setReceiveCurrency: Dispatch<SetStateAction<string>>;
  sendAmount:string,
  setSendAmount:Dispatch<SetStateAction<string>>
};

export type CurrencyPairProps = {
  selectedCurrency: string;
  receiveCurrency: string;
 
       
};
export type CurrencyPairWithAmountProps = CurrencyPairProps & {
  sendAmount: string;
};

export type ExchangeRateHistory={
  fromDate:string ,
  baseCurrency:string,
  quoteCurrency:string
}
export type Currency = {
  iso_code: string;
  name: string;
  symbol: string;
};

  export type TimeRange = "1D" | "1W" | "1M" | "3M" | "1Y" | "5Y";

  export type HistoryDateItem = {
    name: TimeRange;
    value: string;
  };