import { Response } from "express";
import { authrequest } from "../types/request";
import { prisma } from "../lib/prisma";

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