import { body } from "express-validator";

export const register_schema = ([
    body("first_name").isString().isLength({min: 3, max: 14}).withMessage("first_name is required and must be a string also must be between 3 and 14 characters."),
    body("last_name").isString().isLength({min: 3, max: 14}).withMessage("last_name is required and must be a string also must be between 3 and 14 characters."),
    body("state").isString().isLength({min: 4, max: 9}).withMessage("state is required and must me string and must be between 4 and 9 characters."),
    body("phone_number").isString().isLength({min: 10, max: 10}).withMessage("phone_number is required and must be 10 characters"),
    body("email").isEmail().withMessage("email is required!"),
    body("password").isString().isLength({min: 8, max: 100}).withMessage("password is required and must be between 8  and 100 characters"),
    body("confirm_password").isString().isLength({min: 8, max: 100}).withMessage("confirm_password is required and must be between 8  and 100 characters")
]);

export const login_schema = ([
    body("credential").optional().isString().withMessage("Credential is required!"),
    body("email").if(body("credential").not().exists()).isEmail().withMessage("email is required!"),
    body("password").if(body("credential").not().exists()).isString().isLength({min: 8, max: 100}).withMessage("password is required and must be between 8  and 100 characters"),
]);

export const changePasswordSchema = ([
    body("CurrentPassword").isString().isLength({min: 8, max: 100}).withMessage("Current password is required and must be a string also must be between 8 and 100 characters."),
    body("NewPassword").isString().isLength({min: 8, max: 100}).withMessage("New password is required and must be a string also must be between 8 and 100 characters."),
]);

export const role_schema = ([
    body("email").isEmail().withMessage("email is required!"),
    body("role").isString().withMessage("role is required!"),
]);

export const detail_schema = ([
    body("first_name").isString().isLength({min: 3, max: 14}).withMessage("first_name is required and must be a string also must be between 3 and 14 characters."),
    body("last_name").isString().isLength({min: 3, max: 14}).withMessage("last_name is required and must be a string also must be between 3 and 14 characters."),
    body("state").isString().isLength({min: 4, max: 9}).withMessage("state is required and must me string and must be between 4 and 9 characters."),
    body("phone_number").isString().isLength({min: 10, max: 10}).withMessage("phone_number is required and must be 10 characters"),
    body("email").isEmail().withMessage("email is required!"),
]);

export const send_money_schema = ([
    body("phone_number").isString().isLength({min: 10, max: 10}).withMessage("phone_number is required and must be 10 characters"),
    body("amount").isString().isLength({min: 1, max: 2}).withMessage("amount is required! and you can only send money between $1 --- $99"),
    body("secret_key").isString().isLength({min: 4, max: 4}).withMessage("secret_key is required! and must be 4 characters"),
]);
