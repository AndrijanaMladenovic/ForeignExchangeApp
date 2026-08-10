import type { ConversionSummaryProps } from "../../types/currency";

function ConversionSummary({
  selectedCurrency,
  receiveCurrency,
  receiveAmount,
  sendAmount,
  addConversionLog,
  selectedRate,
  toggleFavorite,
}: ConversionSummaryProps) {
  console.log(typeof selectedRate);
  return (
    <div className="flex justify-between col-span-full border-t-2 border-dashed border-neutral-400 pt-3.5">
      <div>
        <h1>
          1 {selectedCurrency} = {selectedRate?.toFixed(4)} {receiveCurrency}
        </h1>
      </div>
      <div className="flex items-center gap-5">
        <button
          onClick={() => toggleFavorite(selectedCurrency, receiveCurrency)}
          className="buttonPrimary flex gap-1 items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="none"
            viewBox="0 0 16 16">
            <path
              fill="#0A0A0A"
              d="M7.332 2.41c.281-.562 1.078-.538 1.336 0l1.547 3.118 3.422.492c.61.094.843.844.398 1.29l-2.46 2.413.585 3.399c.094.61-.562 1.078-1.101.797l-3.047-1.617-3.07 1.617c-.54.28-1.196-.188-1.102-.797l.586-3.399L1.965 7.31c-.446-.445-.211-1.195.398-1.289l3.446-.492z"
            />
          </svg>
          FAVORITE
        </button>
        <button
          className="buttonSecondary"
          onClick={() =>
            addConversionLog(
              selectedCurrency,
              receiveCurrency,
              sendAmount,
              receiveAmount,
            )
          }>
          LOG CONVERSION
        </button>
      </div>
    </div>
  );
}

export default ConversionSummary;
