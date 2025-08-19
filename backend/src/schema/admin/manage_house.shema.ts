import { body } from "express-validator";
import { HouseAction } from "@prisma/client";

export const createHouseValidation = [
  body("phone_number").isString().isLength({min: 10, max: 10}).withMessage("phone_number is required and must be 10 characters"),
  body("meterNumber").isString().withMessage("Meter number must be a string").withMessage("Meter number is required"),
  body("address").isString().withMessage("Address must be a string").withMessage("Address is required"),
  body("houseNumber").optional().isString().withMessage("House number is required"),
  body("status").isIn(Object.values(HouseAction)).withMessage(`Status must be one of: ${Object.values(HouseAction).join(", ")}`),
];

export const updateHouseValidation = [
  body("id").isString().withMessage("House id must be a string").withMessage("House id is required"),
  body("meterNumber").isString().withMessage("Meter number must be a string"),
  body("address").isString().withMessage("Address must be a string"),
  body("houseNumber").optional().isString().withMessage("House number is required"),
  body("floors").optional().isInt({ min: 1 }).withMessage("Floors must be a positive integer"),
  body("status").isIn(Object.values(HouseAction)).withMessage(`Status must be one of: ${Object.values(HouseAction).join(", ")}`),
  body("ownerId").optional().isString().withMessage("OwnerId must be a string"),
];
