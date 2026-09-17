const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");

const typeDefs = require("./schema/typeDefs");
const resolvers = require("./schema/resolvers");

const app = express();


// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/graphql_demo")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log("MongoDB Error:", error);
  });


// Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});


// Start server
async function startServer() {
  await server.start();

  app.use(
    "/graphql",
    cors(),
    express.json(),
    expressMiddleware(server)
  );

  app.listen(8001, () => {
    console.log("Server running on http://localhost:8001");
    console.log("GraphQL running on http://localhost:8001/graphql");
  });
}

startServer();