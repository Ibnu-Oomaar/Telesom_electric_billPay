import { Router } from "express";
import { createHouse, deleteHouse, getAllHouses, getOwnerHouse, searchHouse, updateHouse } from "../controllers/Admin/houses.controller";
import { createBill, createBillCash, deleteBill, getAllBills, updateBill } from "../controllers/Admin/bills.controller";
import { authentication } from "../validation/authentication";
import { autherize } from "../validation/autherize";
import { ROLE } from "@prisma/client";
import { createHouseValidation, updateHouseValidation } from "../schema/admin/manage_house.shema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { adminDeleteUser, adminGetAllUsers, searchUser } from "../controllers/Admin/user.controller";

const adminRouter = Router();

adminRouter.post("/searchUser/:phone_number", authentication, autherize([ROLE.ADMIN]), searchUser);
adminRouter.get("/listUsers", authentication, autherize([ROLE.ADMIN]), adminGetAllUsers);
adminRouter.delete("/deleteUser/:id", authentication, autherize([ROLE.ADMIN]), adminDeleteUser);

adminRouter.post("/createHouses", authentication, autherize([ROLE.ADMIN]), createHouseValidation, validation_middle_ware, createHouse);
adminRouter.post("/listHouses", authentication, autherize([ROLE.ADMIN]), getAllHouses);
adminRouter.post("/ownerHouse/:id", authentication, autherize([ROLE.ADMIN]), getOwnerHouse);
adminRouter.post("/searchHouse/:meterNumber", authentication, autherize([ROLE.ADMIN]), searchHouse);
adminRouter.put("/updateHouse/:id", authentication, autherize([ROLE.ADMIN]), updateHouseValidation, validation_middle_ware, updateHouse);
adminRouter.delete("/deleteHouse/:id", authentication, autherize([ROLE.ADMIN]), deleteHouse);

adminRouter.post("/createBills", authentication, autherize([ROLE.ADMIN]), createBill);
adminRouter.post("/payCash", authentication, autherize([ROLE.ADMIN]), createBillCash);
adminRouter.get("/listBills", authentication, autherize([ROLE.ADMIN]), getAllBills);
adminRouter.put("/updateBills/:id", authentication, autherize([ROLE.ADMIN]), updateBill);
adminRouter.delete("/deleteBills/:id", authentication, autherize([ROLE.ADMIN]), deleteBill);

export default adminRouter;
