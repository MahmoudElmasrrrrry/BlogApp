import userModel from "../../DB/models/userModel/userModels.js";
import { successHandel } from "../../utils/successHandler.js";

export const signup = async (req, res, next) => {
  const { firstName, lastName, email, password, age } = req.body;
  const isExist = await userModel.findOne({
    where: { email },
  });

  if (isExist) return next(new Error("user already exist", { cause: 400 }));

  const user = await userModel.create({
    firstName,
    lastName,
    email,
    password,
    age,
  });

  return res.status(201).json({ msg: "Done", user });
};

export const login = async (req, res, next) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ where: { email } });
  if (!user || user.password !== password) return next(new Error("In-valid ... somthing wroen", { cause: 404 }));

  return successHandel({res, msg:"Created!", data: blog})

};
