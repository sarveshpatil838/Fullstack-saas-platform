interface Props { label: string; value: string; trend: string; negative?: boolean; }

export function SalesMetricsCard({ label, value, trend, negative }: Props) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      <p className={`text-xs font-medium mt-1 ${negative ? "text-red-500" : "text-emerald-600"}`}>{trend}</p>
    </div>
  );
}
