import { PrismaClient } from "@prisma/client";
import { Response } from "express";
import nodemailer from "nodemailer";
import { authrequest } from "../../types/request";
import { ICreateMessageAwakening } from "../../types/awakening.type";
const prisma = new PrismaClient();
import { getIO } from "../../helpers/socket";


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const createMessage = async(req: authrequest, res: Response) => {
  try {
    const data: ICreateMessageAwakening = req.body;

    const message = await prisma.awakening.create({
      data: {
        message: data.text,
        link: data.link,
        user_id: req.user_id!,
      },
    });

    const io = getIO();
    io.emit("newMessage", message);

    const users = await prisma.users.findMany({
      where: { 
          setting: {
            emailNotification: true
          },
          email: {
              not: ""
          }
      },
      select: { 
          email: true,
          first_name: true
      },
    });

    const sendEmailPromises = users.map((user) =>
      transporter.sendMail({
        from: `"Electricity Bills" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: "Electricity Bill Payment Reminder",
        html: `
          <p>Hello ${user.first_name || "Valued User"},</p>
          <p>${data.text}</p>
          ${data.link ? `<p><a href="${data.link}">More details</a></p>` : ""}
          <p>Thank you for using our service.</p>
          <p>Best regards,.</p>
          <p>TelesomPay Team.</p>
        `,
      })
    );

    await Promise.all(sendEmailPromises);

    res.status(201).json({
      isSuccess: true,
      Message: "Awakening sent successfully by message and email",
      content: message,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      isSuccess: false,
      Message: "Oops! Something went wrong with the server!",
    });
  }
};


export const getAllMessages = async(req: authrequest, res: Response) => {
    try {

        const message = await prisma.awakening.findMany({
          orderBy: {
              created_At: "desc"
            },
            include: {
                user: {
                    select: {
                        first_name: true,
                        last_name: true,
                    }
                }
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Messages received successfully",
            content: message
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    };
}