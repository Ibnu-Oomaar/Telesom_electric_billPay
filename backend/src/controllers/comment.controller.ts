import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
const prisma = new PrismaClient();

export const create_comment  = async (req: authrequest, res: Response) => {
    try {

        const text: string = req.body.text

        if(!text) {
            res.status(404).json({
                isSuucess: false,
                Message: "text is required!"
            });

            return;
        }
        
        const comment = await prisma.comments.create({
            data: {
                text: text,
                user_id: req.user_id!
            },
            include: {
                user: {
                    select: {
                        first_name: true,
                        last_name: true,
                        role: true,
                        profile: true
                    }
                }
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Your comment has been added and we will show it as soon as possible",
            comment: comment
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}


export const get_accepted_comments  = async (req: Request, res: Response) => {
    try {

        const page = req.query.page as string;
        const size = req.query.size as string;
        const skip = (+page - 1) * +size

        const comments = await prisma.comments.findMany({
            where: {
              accepted: true  
            },
            orderBy: {
                created_At: "desc"
            },
            include: {
                user: {
                    select: {
                        first_name: true,
                        last_name: true,
                        role: true,
                        profile: true
                    }
                }
            },
            skip: skip,
            take: +size
        });

        res.status(200).json({
            isSuccess: true,
            comment: comments,
            page,
            size
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}


export const delete_my_comment = async (req: authrequest, res: Response) => {
    try {

        const ID = req.params.id

        await prisma.comments.delete({
            where: {
                id: ID
            }
        });

        res.status(200).json({
            isSuccess: true,
            Message: "Comment delete sucessfully"
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}
