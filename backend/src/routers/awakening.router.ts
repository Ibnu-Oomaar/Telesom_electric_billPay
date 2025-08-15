import { Router } from "express";
import { authentication } from "../validation/authentication";
import { AwakeningSchema } from "../schema/awakening.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { autherize } from "../validation/autherize";
import { ROLE } from "@prisma/client";
import { createMessage, getAllMessages } from "../controllers/Admin/awakening.controller";
const awakening_router = Router();

awakening_router.post("/create", authentication, autherize([ROLE.ADMIN]), AwakeningSchema, validation_middle_ware, createMessage);
awakening_router.get("/list", authentication, autherize([ROLE.ADMIN]), getAllMessages);

export default awakening_router;