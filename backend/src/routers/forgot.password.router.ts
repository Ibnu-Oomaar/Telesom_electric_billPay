import { Router } from "express";
import { forgot_password, reset_password, verifyCode } from "../controllers/forgot.password.controller";
import { codeBody, extraCodeBody, extraPlusCodeBody } from "../schema/email.code.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { apiLimiter } from "../validation/rate.limit";
const code = Router();

code.post("/send-code", apiLimiter, codeBody, validation_middle_ware, forgot_password);
code.post("/verify-code", apiLimiter, extraCodeBody, validation_middle_ware, verifyCode);
code.post("/reset-password", apiLimiter, extraPlusCodeBody, validation_middle_ware, reset_password);

export default code;