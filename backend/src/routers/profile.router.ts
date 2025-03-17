import { Router } from "express";
import { authentication } from "../validation/authentication";
import { update_profile } from "../controllers/profile.controller";
import { validation_middle_ware } from "../validation/validation.middleware";
import { updateProfileSchema } from "../schema/profile.schema";
const profile_router = Router();

profile_router.put("/update", authentication, updateProfileSchema, validation_middle_ware, update_profile);

export default profile_router;