import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";


export const validation_middle_ware = async (req: Request, res: Response, nex: NextFunction) => {
    const error = validationResult(req);
    if(!error.isEmpty()) {
        res.status(400).json({
            iSsuccess: false,
            Message: error.array()
        });

        return;
    }

    nex();
}