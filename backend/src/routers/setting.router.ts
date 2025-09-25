import { Router } from "express";
import { authentication } from "../validation/authentication";
import { emailNotification, phone_numberNotification } from "../controllers/setting.controller";
import { apiLimiter } from "../validation/rate.limit";
const setting = Router();

setting.put("/emailNotification", apiLimiter, authentication, emailNotification);
setting.put("/phone_numberNotification", apiLimiter, authentication, phone_numberNotification);

export default setting;