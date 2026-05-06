import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("blogApp", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

export const connectionDB = async () => {
  sequelize
    .authenticate()
    .then(() => {
      console.log("Database Connected");
    })
    .catch((err) => {
      console.log("Error conected", err);
    });
};

export const sync = async () => {
  sequelize
    .sync({
      alter: false,
      force: false,
    })
    .then(() => console.log("Sync successfully"))
    .catch((err) => console.log("Error sync  the error:", err));
};
