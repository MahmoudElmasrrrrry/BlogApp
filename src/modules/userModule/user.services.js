import { where } from "sequelize";
import userModel from "../../DB/models/userModel/userModels.js";
import { notFound } from "../../utils/exception.js";

export const update = async (req, res, next) => {
  const id = req.params.id;
  const { firstName, lastName, age } = req.body;
  const exist = await userModel.findOne({
    where: { id },
  });

  if (!exist) return next(new notFound());

  const user = await userModel.update(
    { firstName, lastName, age },
    { where: { id } }
  );

  return res.status(200).json({ msg: "Updated", user });
};
