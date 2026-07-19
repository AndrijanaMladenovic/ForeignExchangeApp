import type { ExchangeRate, GetPastDateOptions, HistoryTabs } from "../types/currency";

export function getPastDate({days=0,months=0,years=0}:GetPastDateOptions){
  const date = new Date();
  
  if(days)date.setDate(date.getDate()-days);
  if(months) date.setMonth(date.getMonth()-months)
  if(years) date.setFullYear(date.getFullYear()-years)

    return new Intl.DateTimeFormat('fr-CA',{
      year:"numeric",
      month:"2-digit",
      day:"2-digit"
    }).format(date)
}

export function calculateHistoryStats(data:ExchangeRate[]):HistoryTabs[]{
  const openValue = data[data.length-1].rate;
  const lastValue = data[0].rate;
  const changeValue = openValue -lastValue
  const percentChange = (changeValue/openValue )*100;
  return [
    { name: "open", value: openValue.toFixed(4) },
    { name: "last", value: lastValue.toFixed(4)  },
    { name: "change", value: changeValue.toFixed(4),isPositive: changeValue >= 0, },
    { name: "% change", value:` ${percentChange.toFixed(4)} %` ,isPositive: percentChange >= 0, },
  ];

}