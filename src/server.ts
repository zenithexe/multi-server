import Fastify, { FastifyInstance, RouteShorthandOptions } from "fastify";
import fastifyMongo from "@fastify/mongodb";
import { userPlugin } from "./plugins/user/user.plugin";
import { initializeDBConnections } from "./config/databse";
import { set } from "mongoose";
import { organisationPlugin } from "./plugins/organisation/organisation.plugin";

const server: FastifyInstance = Fastify({
  logger: true,
});

// Base Route
server.get("/", async (request, reply) => {
  return { message: "Hello World!" };
});

const start = async () => {
  try {
    // Initialize database connections
    await initializeDBConnections();

    server.register(userPlugin);
    server.register(organisationPlugin);

    await server.listen({ port: 3000, host: "0.0.0.0" });
    console.log("Server listening on http://localhost:3000");
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
