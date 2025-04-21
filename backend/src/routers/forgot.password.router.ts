import { Router } from "express";
import { forgot_password, reset_password, verifyCode } from "../controllers/forgot.password.controller";
import { codeBody, extraCodeBody, extraPlusCodeBody } from "../schema/email.code.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
const code = Router();

code.post("/send-code", codeBody, validation_middle_ware, forgot_password);
code.post("/verify-code", extraCodeBody, validation_middle_ware, verifyCode);
code.post("/reset-password", extraPlusCodeBody, validation_middle_ware, reset_password);

export default code;