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
  receiveAmount :string,
  selectedRate?:number,
  sendAmount:string,
  addConversionLog:(selectedCurrency:string,receiveCurrency:string,sendAmount:string,receiveAmount:string)=>void;
  toggleFavorite:(selectedCurrency:string, receiveCurrency:string)=>void
}

export type DashboardTab = "history" | "compare" | "favorites" | "log";

export type DashboardTabsProps = {
  activeTab: DashboardTab;
  setActiveTab: React.Dispatch<React.SetStateAction<DashboardTab>>;
   favorites: FavoritePair[];
   conversionLogs:ConversionLogView[];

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
  favorites: string[];
   addConversionLog:(selectedCurrency:string,receiveCurrency:string,sendAmount:string,receiveAmount:string)=>void;
  toggleFavorite: (currencyCode: string) => void;


};

export type CurrencyPairProps = {
  selectedCurrency: string;
  receiveCurrency: string;
 
       
};
export type ConversionLogItem = {
  id: string;
  selectedCurrency: string;
  receiveCurrency: string;
  sendAmount: string;
  receiveAmount: string;
  createdAt: string;
};

export type CurrencyPairWithAmountProps = CurrencyPairProps & {
  sendAmount: string;
  favorites: FavoritePair[];

  conversionLogs:ConversionLogItem[];
toggleFavorite: (baseCurrency: string,quoteCurrency:string) => void;
clearConversionLogs:()=>void;
deleteConversionLog:(id:string)=>void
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


 export type FavoritePair={
   baseCurrency: string;
  quoteCurrency: string;
 }

export type FavoriteCardProps = {
  onRemove: () => void;
  baseCurrency: string;
  quoteCurrency: string;
};

export type FavoritesViewProps = {
  favorites: FavoritePair[];
  toggleFavorite: (
    baseCurrency: string,
    quoteCurrency: string,
  ) => void;
};

 export type ConversionLogView={
  sendAmount:string,
 receiveCurrency:string,
 receiveAmount:string,
 selectedCurrency:string
 }

export type ConversionLogViewProps = {
  conversionLogs: ConversionLogItem[];
  clearConversionLogs:()=>void;
  deleteConversionLog:(id:string)=>void;

};

export type ConversionLogCardProps = {
  selectedCurrency: string;
  receiveCurrency: string;
  sendAmount: string;
  receiveAmount: string;
  logDate: string;
  onDelete:(id:string)=>void;
  id:string
};

export type HistoryChartProps = {
  data: ExchangeRate[];
  activeDate:string;
  selectedCurrency:string,
  receiveCurrency:string
};