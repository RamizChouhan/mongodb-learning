const typeDefs = `#graphql

  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
    createdAt: String
    updatedAt: String
  }

  type Query {
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    createUser(
      name: String!
      email: String!
      age: Int
    ): User

    deleteUser(id: ID!): User
  }

`;

module.exports = typeDefs;