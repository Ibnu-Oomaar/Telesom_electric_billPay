import { NextFunction, Request, Response } from "express";
import { authrequest } from "../types/request";
import jwt from "jsonwebtoken"
const key = process.env.JWT_SECRET_KEY


export const authentication = async (req: authrequest, res: Response, next: NextFunction) => {
    try {

        const auth_header = req.headers.authorization;

        if(!auth_header) {
            res.status(401).json({
                isSuccess: false,
                Message: "validation error (no auth_header)"
            });

            return;
        }

        const token = auth_header.split(" ")[1];

        if(!token) {
            res.status(401).json({
                isSuccess: false,
                Message: "validation error (no token)"
            });

            return;
        }

        const result = await jwt.verify(token, key as string) as {user_id: string}

        if(!result) {
            res.status(401).json({
                isSuccess: false,
                Message: "validation error (invalid or expired token!)"
            });

            return;
        }

        req.user_id = result.user_id;

        next();
        
    } catch (error) {
        console.log(error);
        res.status(401).json({
            isSuccess: false,
            Message: "validation error"
        });
    }
}