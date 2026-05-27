import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface Props { data: { month: string; revenue: number; target: number }[] }

export function RevenueChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tickFormatter={(v) => `$${(v/1000).toFixed(0)}K`} tick={{ fontSize: 11 }} />
        <Tooltip formatter={(v: number) => [`$${(v/1000).toFixed(0)}K`]} />
        <Legend />
        <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[4,4,0,0]} />
        <Bar dataKey="target" fill="#e5e7eb" name="Target" radius={[4,4,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
