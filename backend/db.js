const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "postgres://user:pass@localhost:5432/db?schema=public"
);

module.exports = sequelize;
