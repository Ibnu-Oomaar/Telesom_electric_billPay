import { body } from "express-validator";
import { HouseAction } from "../../../generated/prisma/enums";

export const createHouseValidation = [
  body("phone_number").isString().isLength({min: 10, max: 10}).withMessage("phone_number is required and must be 10 characters"),
  body("meterNumber").isString().withMessage("Meter number must be a string").withMessage("Meter number is required"),
  body("address").isString().withMessage("Address must be a string").withMessage("Address is required"),
  body("houseNumber").optional().isString().withMessage("House number is required"),
  body("status").isIn(Object.values(HouseAction)).withMessage(`Status must be one of: ${Object.values(HouseAction).join(", ")}`),
];
