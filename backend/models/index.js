const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isActivated: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  activationLink: {
    type: DataTypes.STRING,
  },
});

const Token = sequelize.define("Token", {
  user: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: "id",
    },
  },
  refreshToken: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

User.hasOne(Token, {
  onDelete: "CASCADE",
  foreignKey: "user",
});

Token.belongsTo(User, {
  foreignKey: "user",
});

module.exports = { TokenModel: Token, UserModel: User };
