import { DataTypes } from "sequelize";
import { sequelize } from "../../connection.js";
import userModel from "../userModel/userModels.js";

export const blogModel = sequelize.define(
  "blog app",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    body: {
      type: DataTypes.STRING,
    },
  }
);
userModel.hasMany(blogModel, {
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});
blogModel.belongsTo(userModel);
