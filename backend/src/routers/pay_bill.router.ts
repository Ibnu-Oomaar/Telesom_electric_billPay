import { Router } from "express";
import { authentication } from "../validation/authentication";
import { pay_schema } from "../schema/pay_bill.schema";
import { validation_middle_ware } from "../validation/validation.middleware";
import { downloadBillPdf, listMyAllBills, myAllStatisticsBills, payBill } from "../controllers/pay_bills.controller";
import { apiLimiter } from "../validation/rate.limit";
const pay = Router();

pay.post("/pay-bill", apiLimiter, authentication, pay_schema, validation_middle_ware, payBill);
pay.get("/list/:status", apiLimiter, authentication, listMyAllBills);
pay.get("/myAllStatisticsBills", apiLimiter, authentication, myAllStatisticsBills);
pay.get("/pdf/:billId", apiLimiter, authentication, downloadBillPdf);

export default pay