import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
const prisma = new PrismaClient();

export const get_my_credit_balance = async (req: authrequest, res: Response) => {
    try {

        const user = await prisma.users.findFirst({
            where: {
                id: req.user_id
            },
            include: {
                balance: {
                    select: {
                        credit_balance: true
                    }
                }
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        res.status(200).json({
            isSuccess: true,
            Message: "Your balance get successfully",
            myBalance: `${user.balance?.credit_balance}`
        });

        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}

export const get_my_zaad_balance = async (req: authrequest, res: Response) => {
    try {

        const user = await prisma.users.findFirst({
            where: {
                id: req.user_id
            },
            include: {
                balance: {
                    select: {
                        zaad_balance: true
                    }
                }
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        res.status(200).json({
            isSuccess: true,
            Message: "Your balance get successfully",
            myBalance: `${user.balance?.zaad_balance}`
        });

        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}

export const get_my_edahab_balance = async (req: authrequest, res: Response) => {
    try {

        const user = await prisma.users.findFirst({
            where: {
                id: req.user_id
            },
            include: {
                balance: {
                    select: {
                        edahab_balance: true
                    }
                }
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        res.status(200).json({
            isSuccess: true,
            Message: "Your balance get successfully",
            myBalance: `${user.balance?.edahab_balance}`
        });

        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}