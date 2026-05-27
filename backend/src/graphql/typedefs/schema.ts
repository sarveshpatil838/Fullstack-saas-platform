export const typeDefs = `#graphql
  type Query {
    me: User
    salesMetrics(period: String!): SalesMetrics!
    opportunities(stage: String, limit: Int): [Opportunity!]!
    reports: [Report!]!
    dashboardSummary: DashboardSummary!
  }

  type Mutation {
    login(email: String!, password: String!): AuthPayload!
    createOpportunity(input: OpportunityInput!): Opportunity!
    createReport(input: ReportInput!): Report!
  }

  type Subscription {
    salesMetricsUpdated: SalesMetrics!
  }

  type User {
    id: ID!
    email: String!
    name: String!
    role: String!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type SalesMetrics {
    totalRevenue: Float!
    dealsWon: Int!
    dealsLost: Int!
    pipelineValue: Float!
    winRate: Float!
    avgDealSize: Float!
    period: String!
  }

  type Opportunity {
    id: ID!
    name: String!
    value: Float!
    stage: String!
    probability: Float!
    closeDate: String!
  }

  type DashboardSummary {
    metrics: SalesMetrics!
    recentOpportunities: [Opportunity!]!
    revenueByMonth: [MonthlyRevenue!]!
  }

  type MonthlyRevenue {
    month: String!
    revenue: Float!
    target: Float!
  }

  type Report {
    id: ID!
    title: String!
    type: String!
    createdAt: String!
  }

  input OpportunityInput {
    name: String!
    value: Float!
    stage: String!
    probability: Float!
    closeDate: String!
  }

  input ReportInput {
    title: String!
    type: String!
    config: String!
  }
`;
