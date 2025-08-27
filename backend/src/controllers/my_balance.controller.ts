import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
const prisma = new PrismaClient();

export const get_my_credit_balance = async (req: authrequest, res: Response) => {
    try {

        const credit = await prisma.balance.findFirst({
            where: {
                user_id: req.user_id
            },
            select: {
                credit_balance: true
            }
        })

        if(!credit) {
            res.status(404).json({
                isSuccess: false,
                Message: "You have no credit balance"
            });

            return;
        }

        res.status(200).json({
            isSuccess: true,
            Message: "Your balance get successfully",
            myBalance: `${credit.credit_balance}`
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

        const zaad = await prisma.balance.findFirst({
            where: {
                user_id: req.user_id
            },
            select: {
                zaad_balance: true
            }
        })

        if(!zaad) {
            res.status(404).json({
                isSuccess: false,
                Message: "You have no zaad balance"
            });

            return;
        }

        res.status(200).json({
            isSuccess: true,
            Message: "Your balance get successfully",
            myBalance: `${zaad.zaad_balance}`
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

        const edahab = await prisma.balance.findFirst({
            where: {
                user_id: req.user_id
            },
            select: {
                edahab_balance: true
            }
        })

        if(!edahab) {
            res.status(404).json({
                isSuccess: false,
                Message: "You have no edahab balance"
            });

            return;
        }

        res.status(200).json({
            isSuccess: true,
            Message: "Your balance get successfully",
            myBalance: `${edahab.edahab_balance}`
        });

        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}