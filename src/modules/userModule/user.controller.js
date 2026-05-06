import { Router } from "express";
import * as userSerices from "./user.services.js";
const router = Router();

router.patch("/update/:id", userSerices.update)

export default router;
