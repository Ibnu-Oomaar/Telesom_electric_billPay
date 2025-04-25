import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { ISend_money_payload } from "../types/send_money.type";
const prisma = new PrismaClient();


export const send_money_by_zaad = async (req: authrequest, res: Response) => {
    try {

        const data: ISend_money_payload = req.body;
        
        const me = await prisma.users.findFirst({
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

        if(!me) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        if(+data.amount > me.balance?.zaad_balance!) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        const user = await prisma.users.findFirst({
            where: {
                phone_number: data.phone_number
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

        await prisma.balance.update({
            where: {
                user_id: user.id
            },
            data: {
                zaad_balance: user.balance?.zaad_balance! + +data.amount
            }
        });

        await prisma.balance.update({
            where: {
                id: me.id
            },
            data: {
                zaad_balance: me.balance?.zaad_balance! - +data.amount
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Your money send successfully",
            userBalance: `$${user.balance?.zaad_balance}`
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const send_money_by_edahab = async (req: authrequest, res: Response) => {
    try {

        const data: ISend_money_payload = req.body;
        
        const me = await prisma.users.findFirst({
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

        if(!me) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        if(+data.amount > me.balance?.edahab_balance!) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        const user = await prisma.users.findFirst({
            where: {
                phone_number: data.phone_number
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

        await prisma.balance.update({
            where: {
                user_id: user.id
            },
            data: {
                zaad_balance: user.balance?.edahab_balance! + +data.amount
            }
        });

        await prisma.balance.update({
            where: {
                id: me.id
            },
            data: {
                zaad_balance: me.balance?.edahab_balance! - +data.amount
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Your money send successfully",
            userBalance: `$${user.balance?.edahab_balance}`
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}