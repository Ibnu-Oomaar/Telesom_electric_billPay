import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { ISend_money_payload } from "../types/transfer.type";
const prisma = new PrismaClient();

export const get_user_by_phone_number = async (req: authrequest, res: Response) => {
    try {

        const phone_number = req.body.phone_number;

        if(!phone_number) {
            res.status(404).json({
                isSuccess: false,
                Message: "Phone_number is required!"
            });

            return;
        }

        const user = await prisma.users.findUnique({
            where: {
                phone_number: phone_number,
                NOT: {
                    id: req.user_id
                }
            }
        });
        
        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found! & (you can't send money to your self!)"
            });

            return;
        }

        const {password, ...rest} = user;

        res.status(200).json({
            isSuccess: true,
            Message: "User getSuccessfully",
            user: rest
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const send_money_by_zaad = async (req: authrequest, res: Response) => {
    try {

        const data: ISend_money_payload = req.body;

        const my_balance = await prisma.balance.findFirst({
            where: {
                user_id: req.user_id
            }
        });

        if(+data.amount === 0) {
            res.status(400).json({
                isSuccess: false,
                Message: "You can't send $0"
            });

            return;
        }

        if(+data.amount > my_balance?.zaad_balance!) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        const user = await prisma.users.findUnique({
            where: {
                phone_number: data.phone_number
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        const user_balance = await prisma.balance.findFirst({
            where: {
                user_id: user.id
            }
        });

        if(!user_balance) {
            res.status(404).json({
                isSuccess: false,
                Message: "This user have no balance"
            });

            return;
        }

        await prisma.balance.update({
            where: {
                user_id: user.id
            },
            data: {
                zaad_balance: {
                    increment: +data.amount
                }
            }
        });

        await prisma.balance.update({
            where: {
                user_id: req.user_id
            },
            data: {
                zaad_balance: {
                    decrement: +data.amount
                }
            }
        });

        const {password, created_At, state, email, id, profile, role, bio, ...rest} = user;

        res.status(201).json({
            isSuccess: true,
            Message: "Your money send successfully",
            user: rest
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

        const my_balance = await prisma.balance.findFirst({
            where: {
                user_id: req.user_id
            }
        });

        if(+data.amount === 0) {
            res.status(400).json({
                isSuccess: false,
                Message: "You can't send $0"
            });

            return;
        }

        if(+data.amount > my_balance?.edahab_balance!) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        const user = await prisma.users.findUnique({
            where: {
                phone_number: data.phone_number
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        const user_balance = await prisma.balance.findFirst({
            where: {
                user_id: user.id
            }
        });

         if(!user_balance) {
            res.status(404).json({
                isSuccess: false,
                Message: "This user have no balance"
            });

            return;
        }

        await prisma.balance.update({
            where: {
                user_id: user.id
            },
            data: {
                edahab_balance: {
                    increment: +data.amount
                }
            }
        });

        await prisma.balance.update({
            where: {
                user_id: req.user_id
            },
            data: {
                edahab_balance: {
                    decrement: +data.amount
                }
            }
        });

        const {password, created_At, state, email, id, profile, role, bio, ...rest} = user;

        res.status(201).json({
            isSuccess: true,
            Message: "Your money send successfully",
            user: rest
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};