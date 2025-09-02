import { Response } from "express";
import { authrequest } from "../../types/request";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


export const accept_or_reject_comment = async (req: authrequest, res: Response) => {
    try {

        const { id, action }: {id: string, action: boolean} = req.body;

        if(!id) {
            res.status(404).json({
                isSuccess: false,
                Message: "comment id is required!"
            });

            return;
        }

        await prisma.comments.update({
            where: {
                id: id
            },
            data: {
                accepted: action
            }
        });

        res.status(200).json({
            isSuccess: true,
            Message: `${action === true  ? "Comment accepted sucessfully": "Comment rejected sucessfully"}`
        });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}

export const get_all_comments = async (req: authrequest, res: Response) => {
    try {

        const page = req.query.page as string;
        const size = req.query.size as string;
        const skip = (+page - 1) * +size

        const comments = await prisma.comments.findMany({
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
                },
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