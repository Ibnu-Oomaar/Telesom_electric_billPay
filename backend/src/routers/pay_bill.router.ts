import { Router } from "express";
import { authentication } from "../validation/authentication";
import { pay_schema } from "../schema/pay_bill.schema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { payBill } from "../controllers/pay_bills.controller";
const pay = Router();

pay.post("/pay-by-credit", authentication, pay_schema, validation_middle_ware, payBill);

export default pay