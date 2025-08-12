import { body } from "express-validator";

export const pay_schema = [
  body("billId").exists().withMessage("billId is required").isUUID().withMessage("billId must be a valid UUID"),
  body("amount").exists().withMessage("amount is required").isFloat({ gt: 0 }).withMessage("amount must be a number greater than 0"),
  body("method").exists().withMessage("method is required").isIn(["Credit card", "Zaad", "Edahab", "Cash"]).withMessage("method must be one of Credit card, Zaad, Edahab, Cash"),
  body("reference").optional().isString().withMessage("reference must be a string if provided"),
];
