"use client";
import { useQuery, gql } from "@apollo/client";
import { SalesMetricsCard } from "@/components/dashboard/SalesMetricsCard";
import { RevenueChart } from "@/components/charts/RevenueChart";
import { OpportunitiesTable } from "@/components/dashboard/OpportunitiesTable";

const DASHBOARD_QUERY = gql`
  query DashboardSummary {
    dashboardSummary {
      metrics {
        totalRevenue dealsWon dealsLost pipelineValue winRate avgDealSize period
      }
      revenueByMonth { month revenue target }
      recentOpportunities { id name value stage probability closeDate }
    }
  }
`;

export default function DashboardPage() {
  const { data, loading } = useQuery(DASHBOARD_QUERY);

  if (loading) return (
    <div className="flex items-center justify-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
    </div>
  );

  const { metrics, revenueByMonth, recentOpportunities } = data?.dashboardSummary ?? {};

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sales Operations Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Data-driven insights for your team</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <SalesMetricsCard label="Total Revenue" value={`$${((metrics?.totalRevenue ?? 0) / 1e6).toFixed(2)}M`} trend="+12%" />
        <SalesMetricsCard label="Pipeline Value" value={`$${((metrics?.pipelineValue ?? 0) / 1e6).toFixed(1)}M`} trend="+8%" />
        <SalesMetricsCard label="Deals Won" value={String(metrics?.dealsWon ?? 0)} trend="+5" />
        <SalesMetricsCard label="Win Rate" value={`${((metrics?.winRate ?? 0) * 100).toFixed(1)}%`} trend="+2%" />
        <SalesMetricsCard label="Avg Deal Size" value={`$${((metrics?.avgDealSize ?? 0) / 1000).toFixed(0)}K`} trend="+7%" />
        <SalesMetricsCard label="Deals Lost" value={String(metrics?.dealsLost ?? 0)} trend="-2" negative />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold mb-4">Revenue vs Target</h2>
          <RevenueChart data={revenueByMonth ?? []} />
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h2 className="font-semibold mb-4">Recent Opportunities</h2>
          <OpportunitiesTable data={recentOpportunities ?? []} />
        </div>
      </div>
    </div>
  );
}
