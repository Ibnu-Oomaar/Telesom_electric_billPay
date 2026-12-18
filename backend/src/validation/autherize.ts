import { NextFunction, Response } from "express"
import { authrequest } from "../types/request"
import { prisma } from "../lib/prisma"

export const autherize = (role: string[]) => {
    return async (req: authrequest, res: Response, nex: NextFunction) => {
        const user = await prisma.users.findFirst({
            where: {
                id: req.user_id
            }
        });

        if(!user) {
            res.status(401).json({
                isSuccess: false,
                Message: "Unutherized!"
            });

            return;
        }
        
        if(role.includes(user.role)) {
            nex();
            return;
        }

        res.status(401).json({
            isSuccess: false,
            Message: "Unutherized!!"
        });
    }
}