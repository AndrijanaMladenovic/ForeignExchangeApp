import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { HistoryChartProps } from "../../types/currency";

function HistoryChart({
  data,
  activeDate,
  receiveCurrency,
  selectedCurrency,
}: HistoryChartProps) {
  const date = new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    hour: "numeric",
    minute: "numeric",
  }).format(new Date());

  const currentRate = data[data.length - 1]?.rate;
  return (
    <div className="h-[300px] w-full bg-neutral-700 rounded-2xl mt-5">
      <div className="flex justify-between">
        <h1>
          {selectedCurrency}/{receiveCurrency}
        </h1>
        <span>
          {date} {currentRate?.toFixed(4)}
        </span>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis
            tick={{ fill: "#9D9D9D", fontSize: 12 }}
            dataKey="date"
            tickFormatter={(value) =>
              new Intl.DateTimeFormat("en", {
                day: "2-digit",
                month: "short",
              }).format(new Date(value))
            }
            interval={
              activeDate === "5Y"
                ? 250
                : activeDate === "1Y"
                  ? 20
                  : activeDate === "3M"
                    ? 10
                    : activeDate === "1M"
                      ? 4
                      : 0
            }
          />
          <YAxis
            tickFormatter={(value) => Number(value).toFixed(3)}
            domain={["dataMin", "dataMax"]}
          />
          <Tooltip />

          <Line type="monotone" dataKey="rate" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default HistoryChart;
