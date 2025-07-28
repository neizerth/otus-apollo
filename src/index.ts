import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { loadFilesSync } from "@graphql-tools/load-files";
import { makeExecutableSchema } from "@graphql-tools/schema";
import resolvers from "./entites/resolvers";

const typeDefs = loadFilesSync("./**/*.graphql");

const schema = makeExecutableSchema({
	typeDefs,
	resolvers,
});

const server = new ApolloServer({
	schema,
});

const { url } = await startStandaloneServer(server, {
	listen: { port: 3030 },
});

console.log(`🚀  Server ready at: ${url}`);
