import iconChevron from "../../assets/images/icon-chevron-down.svg";
import type { CurrencyCardProps } from "../../types/currency";

function CurrencyCard({
  label,
  currency,
  amount,
  isOpen,
  data,
  editable,
  onToggle,
  onSelect,
  onAmountChange,
}: CurrencyCardProps) {
  return (
    <div className="currencyCard min-w-0 flex-1">
      <div>
        <h1 className="text-white">{label}</h1>
        {editable ? (
          <input
            type="number"
            value={amount}
            onChange={(event) => onAmountChange?.(event.target.value)}
            className="w-full min-w-0 bg-transparent text-5xl text-white outline-none"
          />
        ) : (
          <span className="text-white  text-5xl">{amount}</span>
        )}
      </div>
      <div className="relative currencyButton shrink-0 min-w-[92px]">
        <button
          type="button"
          onClick={() => onToggle()}
          className="flex items-center gap-2 text-white">
          <img
            className="h-6 w-6 rounded-full object-cover"
            src={`https://purecatamphetamine.github.io/country-flag-icons/1x1/${currency.slice(
              0,
              2,
            )}.svg`}
            alt=""
          />

          <span>{currency}</span>
          <img src={iconChevron} alt="" />
        </button>

        {isOpen && (
          <div className="absolute top-full z-10 bg-neutral-500">
            {data.map((item) => (
              <button
                key={item.iso_code}
                type="button"
                onClick={() => {
                  onSelect(item.iso_code);
                }}
                className="flex w-full items-center gap-2 p-2 text-white">
                <img
                  className="h-6 w-6 rounded-full object-cover"
                  src={`https://purecatamphetamine.github.io/country-flag-icons/1x1/${item.iso_code.slice(
                    0,
                    2,
                  )}.svg`}
                  alt="country flag"
                />

                <span>{item.iso_code}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CurrencyCard;
