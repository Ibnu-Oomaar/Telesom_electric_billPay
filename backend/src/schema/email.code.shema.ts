import { body } from "express-validator";


export const codeBody = ([
    body("email").isEmail().withMessage("email is required!")
]);

export const extraCodeBody = ([
    body("email").isEmail().withMessage("email is required!"),
    body("code").isNumeric().isLength({min: 6, max: 6}).withMessage("code is required! and must be 6 characters")
]);

export const extraPlusCodeBody = ([
    body("email").isEmail().withMessage("email is required!"),
    body("new_password").isString().withMessage("new_password is required!"),
    body("confirm_password").isString().withMessage("confirm_password is required!"),
]);

