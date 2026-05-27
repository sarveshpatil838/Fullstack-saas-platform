import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import express from "express";
import cors from "cors";
import { typeDefs } from "./graphql/typedefs/schema";
import { resolvers } from "./graphql/resolvers";
import { AuthService } from "./services/authService";

const authService = new AuthService();

async function main() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use(
    "/graphql",
    expressMiddleware(server, {
      context: async ({ req }) => {
        const token = req.headers.authorization?.replace("Bearer ", "");
        let user = null;
        if (token) {
          try { user = authService.verifyToken(token); } catch {}
        }
        return { user };
      },
    })
  );

  app.get("/health", (_, res) => res.json({ status: "healthy" }));

  app.listen(4000, () => {
    console.log("🚀 GraphQL API: http://localhost:4000/graphql");
  });
}

main().catch(console.error);
