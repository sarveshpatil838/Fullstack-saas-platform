import { SalesService } from "../../services/salesService";
import { AuthService } from "../../services/authService";

const salesService = new SalesService();
const authService = new AuthService();

export const resolvers = {
  Query: {
    me: (_: any, __: any, { user }: any) => user,

    salesMetrics: async (_: any, { period }: { period: string }) => {
      return salesService.getMetrics(period);
    },

    opportunities: async (_: any, { stage, limit }: any) => {
      return salesService.getOpportunities({ stage, limit });
    },

    dashboardSummary: async () => {
      return salesService.getDashboardSummary();
    },

    reports: async (_: any, __: any, { user }: any) => {
      return salesService.getReports(user?.id);
    },
  },

  Mutation: {
    login: async (_: any, { email, password }: any) => {
      return authService.login(email, password);
    },

    createOpportunity: async (_: any, { input }: any, { user }: any) => {
      if (!user) throw new Error("Unauthorized");
      return salesService.createOpportunity(input);
    },

    createReport: async (_: any, { input }: any, { user }: any) => {
      if (!user) throw new Error("Unauthorized");
      return salesService.createReport({ ...input, userId: user.id });
    },
  },
};
