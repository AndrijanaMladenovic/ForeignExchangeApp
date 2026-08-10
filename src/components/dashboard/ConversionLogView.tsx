import type { ConversionLogViewProps } from "../../types/currency";
import { formatLogDate } from "../../utils/formatLogDate";

import ConversionLogCard from "./ConversionLogCard";

function ConversionLogView({
  conversionLogs,
  clearConversionLogs,
  deleteConversionLog,
}: ConversionLogViewProps) {
  return conversionLogs.length > 0 ? (
    <div className="compareContainer">
      <div className="flex justify-between">
        <h1 className="textPreset3 uppercase">conversion log</h1>
        <div className="flex gap-3 items-center">
          <span className="textPreset5 uppercase text-neutral-50">
            {conversionLogs.length} logged
          </span>
          <button onClick={clearConversionLogs}>CLEAR ALL</button>
        </div>
      </div>
      {conversionLogs.map((logItem) => {
        return (
          <ConversionLogCard
            key={logItem.id}
            id={logItem.id}
            selectedCurrency={logItem.selectedCurrency}
            receiveCurrency={logItem.receiveCurrency}
            sendAmount={logItem.sendAmount}
            receiveAmount={logItem.receiveAmount}
            logDate={formatLogDate(logItem.createdAt)}
            onDelete={deleteConversionLog}
          />
        );
      })}
    </div>
  ) : (
    <div className=" py-10">
      <h1 className="textPreset2 text-center pb-4">
        No conversions logged yet
      </h1>
      <p className="textPreset4 text-center">
        Every conversion is recorded here automatically when you tap LOG
        CONVERSION. Your log is private to this session and this browser.
      </p>
    </div>
  );
}

export default ConversionLogView;
