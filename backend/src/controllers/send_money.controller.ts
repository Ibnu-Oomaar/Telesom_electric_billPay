import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { ISend_money_payload } from "../types/send_money.type";
const prisma = new PrismaClient();


export const send_money = async (req: authrequest, res: Response) => {
    try {

        const data: ISend_money_payload = req.body;
        
        const me = await prisma.users.findFirst({
            where: {
                id: req.user_id
            }
        });

        if(!me) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        if(+data.amount > me.balance) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        const user = await prisma.users.findFirst({
            where: {
                id: data.id
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        await prisma.users.update({
            where: {
                id: user.id
            },
            data: {
                balance: user.balance + +data.amount
            }
        });

        await prisma.users.update({
            where: {
                id: me.id
            },
            data: {
                balance: me.balance - +data.amount
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Your money send successfully",
            userBalance: `$${user.balance}`
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}