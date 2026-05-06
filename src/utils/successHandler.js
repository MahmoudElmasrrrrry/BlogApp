export const successHandel = async ({
  res,
  status = 200,
  data,
  msg = "Done",
}) => {
  return res.status(status).json({ status, data, msg });
};
