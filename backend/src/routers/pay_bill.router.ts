import { Router } from "express";
import { authentication } from "../validation/authentication";
import { pay_schema } from "../schema/pay_bill.schema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { listMyAllBills, myAllStatisticsBills, payBill } from "../controllers/pay_bills.controller";
const pay = Router();

pay.post("/pay-bill", authentication, pay_schema, validation_middle_ware, payBill);
pay.get("/list/:status", authentication, listMyAllBills);
pay.get("/myAllStatisticsBills", authentication, myAllStatisticsBills);

export default pay