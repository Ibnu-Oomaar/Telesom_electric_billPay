import { Router } from "express";
import { addHouse, deleteHouse, getAllHouses, getOwnerHouse, searchHouse } from "../controllers/Admin/houses.controller";
import { createBill, payBillByCash, createBillForOwner, deleteBill, getAllBills, getOwnerBill, searchBill } from "../controllers/Admin/bills.controller";
import { authentication } from "../validation/authentication";
import { autherize } from "../validation/autherize";
import { ROLE } from "@prisma/client";
import { createHouseValidation } from "../schema/admin/manage_house.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { adminDeleteUser, adminGetAllUsers, searchUser } from "../controllers/Admin/user.controller";
import { getBillsStatusDistribution, getMonthlyPayments, latestBills, latestRegisters, statistics } from "../controllers/Admin/statistics.controller";
import { accept_or_reject_comment, get_all_comments } from "../controllers/Admin/comment.controller";

const adminRouter = Router();

adminRouter.post("/searchUser", authentication, autherize([ROLE.ADMIN]), searchUser);
adminRouter.get("/listUsers", authentication, autherize([ROLE.ADMIN]), adminGetAllUsers);
adminRouter.delete("/deleteUser/:id", authentication, autherize([ROLE.ADMIN]), adminDeleteUser);

adminRouter.post("/addHouse", authentication, autherize([ROLE.ADMIN]), createHouseValidation, validation_middle_ware, addHouse);
adminRouter.post("/listHouses", authentication, autherize([ROLE.ADMIN]), getAllHouses);
adminRouter.post("/ownerHouse", authentication, autherize([ROLE.ADMIN]), getOwnerHouse);
adminRouter.post("/searchHouse", authentication, autherize([ROLE.ADMIN]), searchHouse);
adminRouter.delete("/deleteHouse/:id", authentication, autherize([ROLE.ADMIN]), deleteHouse);

adminRouter.post("/createBills", authentication, autherize([ROLE.ADMIN]), createBill);
adminRouter.post("/createBillForOwner", authentication, autherize([ROLE.ADMIN]), createBillForOwner);
adminRouter.post("/listAllBills", authentication, autherize([ROLE.ADMIN]), getAllBills);
adminRouter.post("/ownerBill", authentication, autherize([ROLE.ADMIN]), getOwnerBill);
adminRouter.post("/searchBill", authentication, autherize([ROLE.ADMIN]), searchBill);
adminRouter.put("/payBillByCash", authentication, autherize([ROLE.ADMIN]), payBillByCash);
adminRouter.delete("/deleteBill/:id", authentication, autherize([ROLE.ADMIN]), deleteBill);

adminRouter.get("/statistics", authentication, autherize([ROLE.ADMIN]), statistics);
adminRouter.get("/paymentStatistics", authentication, autherize([ROLE.ADMIN]), getMonthlyPayments);
adminRouter.get("/billStatistics", authentication, autherize([ROLE.ADMIN]), getBillsStatusDistribution);
adminRouter.get("/latestRegisters", authentication, autherize([ROLE.ADMIN]), latestRegisters);
adminRouter.get("/latestBills", authentication, autherize([ROLE.ADMIN]), latestBills);

adminRouter.get("/listComments", authentication, autherize([ROLE.ADMIN]), get_all_comments);
adminRouter.put("/comment", authentication, autherize([ROLE.ADMIN]), accept_or_reject_comment);

export default adminRouter;
