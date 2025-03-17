import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
const prisma = new PrismaClient();

export const update_profile = async (req: authrequest, res: Response) => {
    try {
        
        const profile = await prisma.users.update({
            where: {
                id: req.user_id
            },
            data: {
                profile: req.body.profile
            }
        });

        const {password, ...rest} = profile;

        res.status(200).json({
            isSuccess: true,
            Message: "Profile updated successfully",
            profile: rest
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}