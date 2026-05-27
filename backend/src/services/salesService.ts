import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class SalesService {
  async getMetrics(period: string) {
    // In production: query BigQuery/Snowflake for aggregated metrics
    return {
      totalRevenue: 2_450_000,
      dealsWon: 47,
      dealsLost: 12,
      pipelineValue: 8_200_000,
      winRate: 0.796,
      avgDealSize: 52_127,
      period,
    };
  }

  async getOpportunities({ stage, limit = 10 }: any) {
    return prisma.salesOpportunity.findMany({
      where: stage ? { stage } : undefined,
      take: limit,
      orderBy: { value: "desc" },
    });
  }

  async getDashboardSummary() {
    const metrics = await this.getMetrics("current_month");
    const recentOpportunities = await this.getOpportunities({ limit: 5 });
    const revenueByMonth = [
      { month: "Jan", revenue: 380000, target: 350000 },
      { month: "Feb", revenue: 420000, target: 380000 },
      { month: "Mar", revenue: 395000, target: 400000 },
      { month: "Apr", revenue: 510000, target: 450000 },
      { month: "May", revenue: 475000, target: 500000 },
      { month: "Jun", revenue: 270000, target: 520000 },
    ];
    return { metrics, recentOpportunities, revenueByMonth };
  }

  async getReports(userId?: string) {
    return prisma.report.findMany({
      where: userId ? { userId } : undefined,
      orderBy: { createdAt: "desc" },
    });
  }

  async createOpportunity(input: any) {
    return prisma.salesOpportunity.create({ data: { ...input, ownerId: "system" } });
  }

  async createReport(input: any) {
    return prisma.report.create({
      data: { ...input, config: JSON.parse(input.config) },
    });
  }
}
