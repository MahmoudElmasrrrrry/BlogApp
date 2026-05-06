import { connectionDB, sync } from "./DB/connection.js";
import userRouter from "./modules/userModule/user.controller.js";
import authRouter from "./modules/authModules/auth.controller.js"
import blogRouter from "./modules/blogModules/blog.controller.js"
import { blogModel } from "./DB/models/blogModel/blogModels.js";
import userModel from "./DB/models/userModel/userModels.js"; 

const bootstrap = async (app, express) => {
  app.use(express.json());
  const port = 3000;
  await connectionDB();
  await sync();
  app.use("/user", userRouter);
  app.use("/auth", authRouter);
  app.use("/blog", blogRouter);

  app.use((err, req, res, next) => {
  res
    .status(err.cause || 500)
    .json({ errMsg: err.message, status: err.cause || 500, stack: err.stack });
});

  app.listen(port, () => console.log("Example app listing on port", port));
};

export default bootstrap;
