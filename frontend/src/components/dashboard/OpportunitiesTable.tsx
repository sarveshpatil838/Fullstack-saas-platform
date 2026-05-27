interface Opportunity { id: string; name: string; value: number; stage: string; probability: number; }
interface Props { data: Opportunity[] }

const STAGE_COLORS: Record<string, string> = {
  Prospecting: "bg-gray-100 text-gray-700",
  Qualification: "bg-blue-100 text-blue-700",
  Proposal: "bg-yellow-100 text-yellow-700",
  Negotiation: "bg-orange-100 text-orange-700",
  "Closed Won": "bg-green-100 text-green-700",
};

export function OpportunitiesTable({ data }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="text-left text-gray-500 border-b">
          <th className="pb-2 font-medium">Name</th>
          <th className="pb-2 font-medium">Value</th>
          <th className="pb-2 font-medium">Stage</th>
          <th className="pb-2 font-medium">Prob.</th>
        </tr></thead>
        <tbody className="divide-y divide-gray-50">
          {data.map((opp) => (
            <tr key={opp.id} className="hover:bg-gray-50 transition-colors">
              <td className="py-2 font-medium text-gray-900">{opp.name}</td>
              <td className="py-2 text-gray-700">${(opp.value/1000).toFixed(0)}K</td>
              <td className="py-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STAGE_COLORS[opp.stage] ?? "bg-gray-100"}`}>
                  {opp.stage}
                </span>
              </td>
              <td className="py-2 text-gray-700">{(opp.probability * 100).toFixed(0)}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
