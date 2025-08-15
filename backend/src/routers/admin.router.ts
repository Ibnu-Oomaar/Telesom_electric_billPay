import { Router } from "express";
import { getAllUsers } from "../controllers/Admin/user.controller";
import { deleteUser } from "../controllers/user.controller";
import { createHouse, deleteHouse, getAllHouses, updateHouse } from "../controllers/Admin/houses.controller";
import { createBill, createBillCash, deleteBill, getAllBills, updateBill } from "../controllers/Admin/bills.controller";

const adminRouter = Router();

adminRouter.get("/users", getAllUsers);
adminRouter.delete("/users/:id", deleteUser);

adminRouter.get("/houses", getAllHouses);
adminRouter.post("/houses", createHouse);
adminRouter.put("/houses/:id", updateHouse);
adminRouter.delete("/houses/:id", deleteHouse);

adminRouter.post("/bills", createBill);
adminRouter.post("/cash", createBillCash);
adminRouter.get("/list-all-bills", getAllBills);
adminRouter.put("/bills/:id", updateBill);
adminRouter.delete("/bills/:id", deleteBill);

export default adminRouter;
