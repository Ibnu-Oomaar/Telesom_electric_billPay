import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { ICreateMessageAwakening } from "../types/awakening.type";
const prisma = new PrismaClient();



export const createMessage = async(req: authrequest, res: Response) => {
    try {

        const data: ICreateMessageAwakening = req.body;

        const message = await prisma.awakening.create({
            data: {
                message: data.text,
                link: data.link,
                user_id: req.user_id!
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Awakening send successfully",
            content: message
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}


export const getAllMessages = async(req: authrequest, res: Response) => {
    try {

        const message = await prisma.awakening.findMany({
            include: {
                user: {
                    select: {
                        first_name: true,
                        last_name: true,
                    }
                }
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Awakening received successfully",
            content: message
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}