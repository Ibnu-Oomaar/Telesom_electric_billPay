import { Router } from "express";
import { createMessage, getAllMessages } from "../controllers/awakening.controller";
import { authentication } from "../validation/authentication";
import { AwakeningSchema } from "../schema/awakening.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
const awakening_router = Router();

awakening_router.post("/create", authentication, AwakeningSchema, validation_middle_ware, createMessage);
awakening_router.get("/list", authentication, getAllMessages);

export default awakening_router;