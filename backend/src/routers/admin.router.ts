import { Router } from "express";
import { addHouse, deleteHouse, getAllHouses, getOwnerHouse, searchHouse } from "../controllers/Admin/houses.controller";
import { createBill, payBillByCash, createBillForOwner, deleteBill, getAllBills, getOwnerBill, searchBill } from "../controllers/Admin/bills.controller";
import { authentication } from "../validation/authentication";
import { autherize } from "../validation/autherize";
import { createHouseValidation } from "../schema/admin/manage_house.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { adminDeleteUser, adminGetAllUsers, searchUser } from "../controllers/Admin/user.controller";
import { getBillsStatusDistribution, getMonthlyPayments, latestBills, latestRegisters, statistics } from "../controllers/Admin/statistics.controller";
import { accept_or_reject_comment, get_all_comments } from "../controllers/Admin/comment.controller";
import { apiLimiter } from "../validation/rate.limit";
import { ROLE } from "../../generated/prisma/enums";

const adminRouter = Router();

adminRouter.post("/searchUser", apiLimiter, authentication, autherize([ROLE.ADMIN]), searchUser);
adminRouter.get("/listUsers", apiLimiter, authentication, autherize([ROLE.ADMIN]), adminGetAllUsers);
adminRouter.delete("/deleteUser/:id", apiLimiter, authentication, autherize([ROLE.ADMIN]), adminDeleteUser);

adminRouter.post("/addHouse", apiLimiter, authentication, autherize([ROLE.ADMIN]), createHouseValidation, validation_middle_ware, addHouse);
adminRouter.post("/listHouses", apiLimiter, authentication, autherize([ROLE.ADMIN]), getAllHouses);
adminRouter.post("/ownerHouse", apiLimiter, authentication, autherize([ROLE.ADMIN]), getOwnerHouse);
adminRouter.post("/searchHouse", apiLimiter, authentication, autherize([ROLE.ADMIN]), searchHouse);
adminRouter.delete("/deleteHouse/:id", apiLimiter, authentication, autherize([ROLE.ADMIN]), deleteHouse);

adminRouter.post("/createBills", apiLimiter, authentication, autherize([ROLE.ADMIN]), createBill);
adminRouter.post("/createBillForOwner", apiLimiter, authentication, autherize([ROLE.ADMIN]), createBillForOwner);
adminRouter.post("/listAllBills", apiLimiter, authentication, autherize([ROLE.ADMIN]), getAllBills);
adminRouter.post("/ownerBill", apiLimiter, authentication, autherize([ROLE.ADMIN]), getOwnerBill);
adminRouter.post("/searchBill", apiLimiter, authentication, autherize([ROLE.ADMIN]), searchBill);
adminRouter.put("/payBillByCash", apiLimiter, authentication, autherize([ROLE.ADMIN]), payBillByCash);
adminRouter.delete("/deleteBill/:id", apiLimiter, authentication, autherize([ROLE.ADMIN]), deleteBill);

adminRouter.get("/statistics", apiLimiter, authentication, autherize([ROLE.ADMIN]), statistics);
adminRouter.get("/paymentStatistics", apiLimiter, authentication, autherize([ROLE.ADMIN]), getMonthlyPayments);
adminRouter.get("/billStatistics", apiLimiter, authentication, autherize([ROLE.ADMIN]), getBillsStatusDistribution);
adminRouter.get("/latestRegisters", apiLimiter, authentication, autherize([ROLE.ADMIN]), latestRegisters);
adminRouter.get("/latestBills", apiLimiter, authentication, autherize([ROLE.ADMIN]), latestBills);

adminRouter.get("/listComments", apiLimiter, authentication, autherize([ROLE.ADMIN]), get_all_comments);
adminRouter.put("/comment", apiLimiter, authentication, autherize([ROLE.ADMIN]), accept_or_reject_comment);

export default adminRouter;
