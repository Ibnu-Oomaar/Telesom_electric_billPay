import { Router } from "express";
import { list_my_credit_bill_payment, list_my_edahab_bill_payment, list_my_zaad_bill_payment, pay_bill_by_credit, pay_bill_by_edahab, pay_bill_by_zaad } from "../controllers/pay_bills.controller";
import { authentication } from "../validation/authentication";
import { pay_schema } from "../schema/pay_bill.schema";
import { validation_middle_ware } from "../validation/validation.middleware";
const pay = Router();

pay.post("/pay-by-credit", authentication, pay_schema, validation_middle_ware, pay_bill_by_credit);
pay.post("/pay-by-zaad", authentication, pay_bill_by_zaad);
pay.post("/pay-by-edahab", authentication, pay_bill_by_edahab);
pay.get("/list-by-credit", authentication, list_my_credit_bill_payment);
pay.get("/list-by-zaad", authentication, list_my_zaad_bill_payment);
pay.get("/list-by-edahab", authentication, list_my_edahab_bill_payment);

export default pay