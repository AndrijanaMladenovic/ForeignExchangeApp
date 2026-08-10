import type { ConversionLogCardProps } from "../../types/currency";
import arrowIcon from "../../assets/images/icon-arrow-right.svg";
import deleteIcon from "../../assets/images/icon-delete.svg";

function ConversionLogCard({
  selectedCurrency,
  receiveCurrency,
  sendAmount,
  receiveAmount,
  logDate,
  onDelete,
  id,
}: ConversionLogCardProps) {
  return (
    <div className="flex justify-between items-center conversionLogCard">
      <div className="flex gap-3">
        <span className="text-neutral-200 textPreset4">{logDate}</span>
        <p>{selectedCurrency}</p>
        <img src={arrowIcon} alt="" />
        <p>{receiveCurrency}</p>
      </div>

      <div className="flex gap-3">
        <p>{sendAmount}</p>
        <p className=" text-green-500">{receiveAmount}</p>

        <button onClick={() => onDelete(id)}>
          <img src={deleteIcon} alt="" />
        </button>
      </div>
    </div>
  );
}

export default ConversionLogCard;
