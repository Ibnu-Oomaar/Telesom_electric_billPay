import { Router } from "express";
import { authentication } from "../validation/authentication";
import { AwakeningSchema } from "../schema/awakening.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { autherize } from "../validation/autherize";
import { createMessage, getAllMessages } from "../controllers/Admin/awakening.controller";
import { apiLimiter } from "../validation/rate.limit";
import { ROLE } from "../../generated/prisma/enums";
const awakening_router = Router();

awakening_router.post("/create", apiLimiter, authentication, autherize([ROLE.ADMIN]), AwakeningSchema, validation_middle_ware, createMessage);
awakening_router.get("/list", apiLimiter, authentication, getAllMessages);

export default awakening_router;