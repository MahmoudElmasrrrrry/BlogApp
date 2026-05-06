import { blogModel } from "../../DB/models/blogModel/blogModels.js";
import userModel from "../../DB/models/userModel/userModels.js";
import { notFound, unAuthoraized } from "../../utils/exception.js";
import { successHandel } from "../../utils/successHandler.js";

export const createBlog = async (req, res, next) => {
  const { title, body, userId } = req.body;
  const user = await userModel.findByPk(userId);
  if (!user) return next(new notFound("not found user"));

  const blog = await blogModel.create({
    title,
    body,
    userId,
  });
  return successHandel({ msg: "Created", data: blog });
};

// export const upadateBlog = async (req, res, next) => {
//   const {id} = req.params;
//   const { title, body, userId } = req.body;
//   const blog = await userModel.findByPk(id);

//   if (!blog)
//     return next(new notFound("not found user"));
//   if (blog.userId !== userId)
//      return next(new unAuthoraized());

//   await blogModel.update(
//     {
//       body,
//       title,
//     }
//
//   );
//   return successHandel({ res, msg: "Updated", data: blog });
// };

export const upadateBlog = async (req, res, next) => {
  const { id } = req.params; // blog id
  const { title, body, userId } = req.body;

  // هات البلوج
  const blog = await blogModel.findByPk(id);
  if (!blog) return next(new notFound("blog not found"));

  // اتأكد إنه تبع اليوزر ده
  if (blog.userId !== userId)
    return next(new unAuthoraized("you are not allowed"));

  // اعمل تحديث
  await blog.update({ title, body });

  return successHandel({ res, msg: "Updated", data: blog });
};

export const deleteBlog = async (req, res, next) => {
  const { id } = req.params; // blog id
  const { userId } = req.body;

  // هات البلوج
  const blog = await blogModel.findByPk(id);
  if (!blog) return next(new notFound("blog not found"));

  // اتأكد إن البلوج ده تبع اليوزر ده
  if (blog.userId !== userId)
    return next(new unAuthoraized("you are not allowed"));

  // احذف البلوج
  await blog.destroy();

  return successHandel({ res, msg: "Deleted", data: blog });
};

export const getAllBlogs = async (req, res, next) => {
  const { id } = req.params;
  const blog = await blogModel.findAll({
    where: id ? { id } : {},

    include: {
      model: userModel,

      // where: {
      //     id: 1
      // },
      // attributes: {
      //     exclude: ["createdAt"]
      // }
    },
  });
};
