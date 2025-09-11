import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
const prisma = new PrismaClient();


export const emailNotification = async (req: authrequest, res: Response) => {
    try {

        const position = req.body.position as boolean;

        if(!position && typeof position !== "boolean") {
            res.status(400).json({
                isSuccess: false,
                Message: "position is required and must be a boolean"
            });

            return;
        }

        await prisma.settings.update({
            where: {
                user_id: req.user_id
            },
            data: {
                emailNotification: position
            }
        });

        res.status(200).json({
            isSuccess: true,
            Message: `${position === true ? "Email notification enabled": "Email notification disabled"}`,
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            isSuccess: false,
            Message: "Oops! Something went wrong with the server!",
        });
    }
} 

export const phone_numberNotification = async (req: authrequest, res: Response) => {
    try {

        const position = req.body.position as boolean;

        if(!position && typeof position !== "boolean") {
            res.status(400).json({
                isSuccess: false,
                Message: "position is required and must be a boolean"
            });

            return;
        }

        await prisma.settings.update({
            where: {
                user_id: req.user_id
            },
            data: {
                phone_numberNotification: position
            }
        });

        res.status(200).json({
            isSuccess: true,
            Message: `${position === true ? "Phone_number notification enabled": "Phone_number notification disabled"}`
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            isSuccess: false,
            Message: "Oops! Something went wrong with the server!",
        });
    }
} 