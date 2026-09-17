const User = require("../models/user");

const resolvers = {
  Query: {
    // Get all users
    users: async () => {
      const users = await User.find();

      return users;
    },

    // Get single user
    user: async (_, args) => {
      const user = await User.findById(args.id);

      return user;
    },
  },

  Mutation: {
    // Create user
    createUser: async (_, args) => {
      const user = await User.create({
        name: args.name,
        email: args.email,
        age: args.age,
      });

      return user;
    },

    // Delete user
    deleteUser: async (_, args) => {
      const user = await User.findByIdAndDelete(args.id);

      return user;
    },
  },
};

module.exports = resolvers;