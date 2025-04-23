import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { IPay_bill_payload } from "../types/pay_bill.type";
const prisma = new PrismaClient();


export const pay_bill = async (req: authrequest, res: Response) => {
    try {

        const data: IPay_bill_payload = req.body;

        const user = await prisma.users.findFirst({
            where: {
                id: req.user_id
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        if(user?.balance < +data.payment_amount) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        await prisma.pays.create({
            data: {
                cardholder_name: data.cardholder_name,
                cardholder_last_name: data.cardholder_last_name,
                card_number: data.card_number,
                expiration_month: data.expiration_month,
                expiration_year: data.expiration_year,
                security_code: data.security_code,
                payment_amount: data.payment_amount,
                is_payed: true,
                user_id: req.user_id!
            }
        });

        await prisma.users.update({
            where: {
                id: req.user_id
            },
            data: {
                balance: user.balance - +data.payment_amount
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "The invoice has been paid successfully"
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}


export const list_my_bill_payment = async (req: authrequest, res: Response) => {
    try {

        const pay = await prisma.pays.findMany({
            where: {
                user_id: req.user_id
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "The invoice has been paid successfully",
            bill: pay
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}