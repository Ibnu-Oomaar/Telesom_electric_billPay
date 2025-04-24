import { body } from "express-validator";

export const pay_schema = ([
    body("cardholder_name").isString().isLength({min: 3, max: 14}).withMessage("cardholder_name is required! and must be between 3 & 14 characters"),
    body("cardholder_last_name").isString().isLength({min: 3, max: 14}).withMessage("cardholder_last_name is required! and must be between 3 & 14 characters"),
    body("card_number").isString().isLength({min: 19, max: 19}).withMessage("card_number is required! and must be 16 characters"),
    body("expiration_month").isString().isLength({min: 2, max: 2}).withMessage("expiration_month is required! and must be 2 characters"),
    body("expiration_year").isString().isLength({min: 4, max: 4}).withMessage("expiration_year is required! and must be 4 characters"),
    body("security_code").isString().isLength({min: 3, max: 3}).withMessage("security_code is required! and must be 3 characters"),
    body("payment_amount").isString().isLength({min: 2, max: 2}).withMessage("payment_amount is required! and must be between 10$ & 99$"),
]);