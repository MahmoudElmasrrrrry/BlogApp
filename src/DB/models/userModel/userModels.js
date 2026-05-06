import { DataTypes } from "sequelize";
import { sequelize } from "../../connection.js";



const userModel = sequelize.define("user", {
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: {
      isEmail: {
        msg: "email invalid",
      },
    },
  },
  password: {
    type: DataTypes.STRING,
    unique: false,

    allowNull: false,
  },
  age: {
    type: DataTypes.INTEGER,
    validate: {
      min: { msg: "must be greater than or equal 18", args: 18 },
      max: { msg: "must be less than or equal 50", args: 50 },
    },
  }
});
export default userModel;
