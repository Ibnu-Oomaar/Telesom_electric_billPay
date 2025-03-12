import { Router } from "express";
import { login_user, register_user, whoami } from "../controllers/user.controller";
import { login_schema, register_schema } from "../schema/user.schema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { authentication } from "../validation/authentication";
const user_router = Router();

user_router.post("/register", register_schema, validation_middle_ware, register_user);
user_router.post("/login", login_schema, validation_middle_ware, login_user);
user_router.get("/whoami", authentication, whoami);

export default user_router