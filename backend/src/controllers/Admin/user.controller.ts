import { PrismaClient } from "@prisma/client";
import { authrequest } from "../../types/request";
import { Response } from "express";

const prisma = new PrismaClient();

export const adminGetAllUsers = async (req: authrequest, res: Response) => {
    try {

        const page = req.query.page as string;
        const size = req.query.size as string;
        const skip = (+page - 1) * +size
    
        const users = await prisma.users.findMany({ 
            where: {
                role: {
                    not: "ADMIN"
                }
            },
            orderBy: {
                created_At: "desc"
            },
            skip: skip,
            take: +size
        });

        const rest = users.map(({password, ...rest}) => rest);
    
        res.json({ 
            isSuccess: true,
            Message: "Successfully list all users",
            data: rest,
            page,
            size
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};


export const searchUser = async (req: authrequest, res: Response) => {
    try {

        const { phone_number } = req.body;

        const user = await prisma.users.findUnique({ 
            where: {
                phone_number: phone_number,
                role: {
                    not: "ADMIN"
                }
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "Owner not found!"
            });

            return;
        }

        const {password, ...rest} = user;
    
        res.json({ 
            isSuccess: true,
            Message: "Successfully list user search",
            data: [rest],
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const adminDeleteUser = async (req: authrequest, res: Response) => {
    try {

        const { id } = req.params;
    
        await prisma.users.delete({
            where: {
                id: id
            }
        });

        res.json({ 
            isSuccess: true,
            Message: "User deleted successfully"
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};
