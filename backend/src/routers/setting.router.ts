import { Router } from "express";
import { authentication } from "../validation/authentication";
import { emailNotification, phone_numberNotification } from "../controllers/setting.controller";
const setting = Router();

setting.put("/emailNotification", authentication, emailNotification);
setting.put("/phone_numberNotification", authentication, phone_numberNotification);

export default setting;