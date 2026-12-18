import { Router } from "express";
import { get_user_by_email, get_all_users_with_admin_role, login_user, register_user, update_role, update_user_details, deleteUser, changePassword, refreshToken, logout } from "../controllers/user.controller";
import { changePasswordSchema, detail_schema, login_schema, register_schema, role_schema, send_money_schema } from "../schema/user.schema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { authentication } from "../validation/authentication";
import { updateProfileSchema } from "../schema/profile.schema";
import { update_profile } from "../controllers/profile.controller";
import { autherize } from "../validation/autherize";
import { get_user_by_phone_number, send_money_by_edahab, send_money_by_zaad } from "../controllers/transfer.controller";
import { get_my_credit_balance, get_my_edahab_balance, get_my_zaad_balance } from "../controllers/my_balance.controller";
import { apiLimiter, loginLimiter } from "../validation/rate.limit";
import { ROLE } from "../../generated/prisma/enums";
const user_router = Router();

user_router.post("/register", register_schema, validation_middle_ware, register_user);
user_router.post("/login", loginLimiter, login_schema, validation_middle_ware, login_user);
user_router.post("/refresh-token", apiLimiter, refreshToken);
user_router.post("/logout", apiLimiter, logout);
user_router.put("/change-password", apiLimiter, authentication, changePasswordSchema, validation_middle_ware, changePassword);
user_router.delete("/delete", apiLimiter, authentication, deleteUser);
user_router.post("/list-by-email", apiLimiter, authentication, autherize([ROLE.ADMIN]), get_user_by_email);
user_router.post("/list-by-phoneNumber", apiLimiter, authentication, get_user_by_phone_number);
user_router.put("/update-role", apiLimiter, authentication, autherize([ROLE.ADMIN]), role_schema, validation_middle_ware, update_role);
user_router.put("/update-profile", apiLimiter, authentication, updateProfileSchema, validation_middle_ware, update_profile);
user_router.put("/update-details", apiLimiter, authentication, detail_schema, validation_middle_ware, update_user_details);
user_router.get("/list-admins", apiLimiter, get_all_users_with_admin_role);
user_router.post("/send-money-by-zaad", apiLimiter, authentication, send_money_schema, validation_middle_ware, send_money_by_zaad);
user_router.post("/send-money-by-edahab", apiLimiter, authentication, send_money_schema, validation_middle_ware, send_money_by_edahab); 
user_router.get("/list-my-credit-balance", apiLimiter, authentication, get_my_credit_balance);
user_router.get("/list-my-zaad-balance", apiLimiter, authentication, get_my_zaad_balance);
user_router.get("/list-my-edahab-balance", apiLimiter, authentication, get_my_edahab_balance);

export default user_router