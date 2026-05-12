import "dotenv/config";
import http from "node:http";
import { join } from "node:path";
import { ApolloServer } from "@apollo/server";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import { loadFilesSync } from "@graphql-tools/load-files";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { koaMiddleware } from "@thedadi/as-integration-koa";
import Koa from "koa";
import { connectDb } from "./db/connection.js";
import resolvers from "./entites/resolvers.js";

const typeDefs = loadFilesSync(join(process.cwd(), "src/**/*.graphql"));

const schema = makeExecutableSchema({
	typeDefs,
	resolvers,
});

await connectDb();

const app = new Koa();
const httpServer = http.createServer(app.callback());

const server = new ApolloServer({
	schema,
	plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
});

await server.start();

const graphqlHandler = koaMiddleware(server);

app.use(async (ctx, next) => {
	if (ctx.path !== "/graphql") {
		ctx.status = 404;
		ctx.body = "Not found. GraphQL endpoint: /graphql";
		return;
	}
	await graphqlHandler(ctx, next);
});

const portRaw = process.env.PORT?.trim();
if (!portRaw) {
	throw new Error(
		"PORT is not set. Copy .env.example to .env and define PORT.",
	);
}
const port = Number.parseInt(portRaw, 10);
if (!Number.isInteger(port) || port < 1 || port > 65_535) {
	throw new Error(`PORT must be an integer from 1 to 65535, got: ${portRaw}`);
}

await new Promise<void>((resolve) => {
	httpServer.listen({ port }, resolve);
});

console.log(`🚀  Server ready at: http://localhost:${port}/graphql`);
