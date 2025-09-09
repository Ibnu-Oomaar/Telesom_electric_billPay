import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { sendVerificationCode } from "../helpers/sendCode";
const prisma = new PrismaClient();
import argon2 from "argon2";
import crypto from "crypto"


export const forgot_password = async (req: Request, res: Response) => {
    try {

        const email = req.body.email;

        const user = await prisma.users.findUnique({
            where: {
                email: email.toLowerCase()
            }, 
            select: {
                id: true,
                first_name: true,
                last_name: true,
                email: true
            }
        });

        if(!user) {
            res.status(404).json({
                isSucess: false,
                Message: "User not found!"
            });

            return;
        }

        const code = crypto.randomInt(100000, 1000000).toString();

        await prisma.verificationCode.upsert({
            where: {
                user_id: user.id
            },
            update: {
                code: code, 
                expiresAt: new Date(Date.now() + 10 * 60000)
            },
            create: {
                user_id: user.id,
                code: code,
                expiresAt: new Date(Date.now() + 10 * 60000)
            }
        });

        await sendVerificationCode(email, code);

        res.status(201).json({
            isSuccess: true,
            Message: "Successfully send the code",
            user: user
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const verifyCode = async (req: Request, res: Response) => {
    try {

        const code = req.body.code;

        const record = await prisma.verificationCode.findFirst({
            where: {
                code: code
            }
        });

        if(!record || record.code !== code || record.expiresAt < new Date()) {
            res.status(400).json({
                isSuccess: false,
                Message: "Invalid or expired code"
            });

            return;
        }

        const user = await prisma.users.findUnique({
            where: {
                id: record.user_id
            }
        });

        if (!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "User not found!"
            });

            return;
        }

        res.status(200).json({
            isSuccess: true,
            Message: "Valid code. You can now reset your password",
            code: record.code
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}


export const reset_password = async (req: Request, res: Response) => {
    try {

        const { code, new_password, confirm_password } = req.body;

        const record = await prisma.verificationCode.findFirst({
            where: {
                code: code
            }
        });

        if (!record || record.expiresAt < new Date()) {
            res.status(400).json({
                isSuccess: false,
                Message: "Invalid or expired code"
            });

            return;
        }

        const user = await prisma.users.findUnique({
            where: {
                id: record.user_id
            },
            select: {
                id: true
            }
        });

        if (!user) {
            res.status(404).json({
                isSucess: false,
                Message: "User not found!"
            });

            return;
        }

        if(new_password !== confirm_password) {
            res.status(400).json({
                isSuccess: false,
                Message: "Password & cornfirmPassword must be mutch"
            });

            return;
        }

        const hashed = await argon2.hash(new_password);

        await prisma.users.update({
            where: {
                id: user.id
            },
            data: {
                password: hashed
            }
        });

        await prisma.verificationCode.delete({
            where: {
                user_id: user.id
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Successfully reset your password"
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}