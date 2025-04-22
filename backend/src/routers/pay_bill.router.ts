import { Router } from "express";
import { list_my_bill_payment, pay_bill } from "../controllers/pay_bills.controller";
import { authentication } from "../validation/authentication";
import { pay_schema } from "../schema/pay_bill.schema";
import { validation_middle_ware } from "../validation/validation.middleware";
const pay = Router();

pay.post("/pay", authentication, pay_schema, validation_middle_ware, pay_bill);
pay.get("/list", authentication, list_my_bill_payment);

export default pay