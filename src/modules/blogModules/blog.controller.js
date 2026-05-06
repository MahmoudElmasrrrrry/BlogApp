import { Router } from "express";
import * as blogServices from "./blog.services.js";
const router = Router();

router.post("/createBlog", blogServices.createBlog);
router.patch("/updateBlog/:id", blogServices.upadateBlog);
router.delete("/deleteBlog/:id", blogServices.deleteBlog);
export default router;
