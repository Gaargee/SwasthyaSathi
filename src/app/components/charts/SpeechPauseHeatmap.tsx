import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { hour: "6AM", pauses: 2 },
  { hour: "9AM", pauses: 5 },
  { hour: "12PM", pauses: 8 },
  { hour: "3PM", pauses: 12 },
  { hour: "6PM", pauses: 7 },
  { hour: "9PM", pauses: 4 },
];

const getColor = (value: number) => {
  if (value < 5) return "#B8F2E6";
  if (value < 10) return "#8B93FF";
  return "#4C5BFF";
};

export function SpeechPauseHeatmap() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F5F7FA" vertical={false} />
        <XAxis
          dataKey="hour"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6B7280", fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6B7280", fontSize: 12 }}
          label={{ value: "Pauses", angle: -90, position: "insideLeft", fill: "#6B7280" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #E9EAFE",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
          cursor={{ fill: "rgba(76, 91, 255, 0.05)" }}
        />
        <Bar dataKey="pauses" radius={[8, 8, 0, 0]} name="Pause Count">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getColor(entry.pauses)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
