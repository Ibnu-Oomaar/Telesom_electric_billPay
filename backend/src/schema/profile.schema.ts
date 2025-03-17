import { body } from "express-validator";


export const updateProfileSchema = ([
    body("profile").isString().withMessage("profile is required and must be a string")
]);