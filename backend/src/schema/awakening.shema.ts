import { body } from "express-validator";


export const AwakeningSchema = ([
    body("text").isString().withMessage("text is required! and must be string")
]);