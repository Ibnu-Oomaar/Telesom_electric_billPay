import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { IPay_bill_Pay_SIM, IPay_bill_payload } from "../types/pay_bill.type";
const prisma = new PrismaClient();


export const pay_bill_by_credit = async (req: authrequest, res: Response) => {
    try {

        const data: IPay_bill_payload = req.body;

        if (isNaN(parseFloat(data.amount))) {
            res.status(400).json({
                isSuccess: false,
                Message: "amount must be number"
            });
    
            return;
        }

        const user = await prisma.users.findFirst({
            where: {
                id: req.user_id
            },
            include: {
                balance: {
                    select: {
                        credit_balance: true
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

        if(user.balance?.credit_balance! < parseFloat(data.amount)) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        await prisma.payByCredit.create({
            data: {
                cardholder_name: data.cardholder_name,
                cardholder_last_name: data.cardholder_last_name,
                card_number: data.card_number,
                expiration_month: data.expiration_month,
                expiration_year: data.expiration_year,
                security_code: data.security_code,
                amount: parseFloat(data.amount),
                method: "Credit card",
                is_payed: true,
                user_id: req.user_id!
            }
        });

        const balance = await prisma.balance.findUnique({
            where: {
              user_id: req.user_id
            }
          });
          
          if (!balance) {
            res.status(400).json({
              isSuccess: false,
              Message: "Balance record not found for this user"
            });

            return;
          }

        await prisma.balance.update({
            where: {
                user_id: req.user_id
            },
            data: {
                credit_balance: user.balance?.credit_balance! - parseFloat(data.amount)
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

export const pay_bill_by_zaad = async (req: authrequest, res: Response) => {
    try {

        const data: IPay_bill_Pay_SIM = req.body;

        if(!data.phone_number.startsWith("063")) {
            res.status(400).json({
                isSuccess: false,
                Message: "Please enter a valid Zaad number that starts with 063"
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

        if(user.balance?.zaad_balance! < parseFloat(data.amount)) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        await prisma.payByZaad.create({
            data: {
                cardholder_name: user.first_name,
                cardholder_last_name: user.last_name,
                number: data.phone_number,
                amount: parseFloat(data.amount),
                secret_key: data.secret_key,
                method: "Zaad",
                is_payed: true,
                user_id: req.user_id!
            }
        });

        await prisma.balance.update({
            where: {
                user_id: user.id
            },
            data: {
                zaad_balance: user.balance?.zaad_balance! - parseFloat(data.amount)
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

export const pay_bill_by_edahab = async (req: authrequest, res: Response) => {
    try {

        const data: IPay_bill_Pay_SIM = req.body;

        if(!data.phone_number.startsWith("065")) {
            res.status(400).json({
                isSuccess: false,
                Message: "Please enter a valid Edahab number that starts with 065"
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

        if(user.balance?.edahab_balance! < parseFloat(data.amount)) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient balance"
            });

            return;
        }

        await prisma.payByEdahab.create({
            data: {
                cardholder_name: user.first_name,
                cardholder_last_name: user.last_name,
                number: data.phone_number,
                amount: parseFloat(data.amount),
                secret_key: data.secret_key,
                method: "Edahab",
                is_payed: true,
                user_id: req.user_id!
            }
        });

        await prisma.balance.update({
            where: {
                user_id: req.user_id
            },
            data: {
                edahab_balance: user.balance?.edahab_balance! - parseFloat(data.amount)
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
    };
}


export const list_my_credit_bill_payment = async (req: authrequest, res: Response) => {
    try {

        const pay = await prisma.payByCredit.findMany({
            where: {
                user_id: req.user_id
            }
        });

        res.status(201).json({
            isSuccess: true,
            Message: "Successfully list my bills",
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

export const list_my_zaad_bill_payment = async (req: authrequest, res: Response) => {
    try {

        const pay = await prisma.payByZaad.findMany({
            where: {
                user_id: req.user_id
            }
        });

        const rest = pay.map(({number, secret_key, ...rest}) => rest)

        res.status(201).json({
            isSuccess: true,
            Message: "Successfully list my bills",
            bill: rest
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}
export const list_my_edahab_bill_payment = async (req: authrequest, res: Response) => {
    try {

        const pay = await prisma.payByEdahab.findMany({
            where: {
                user_id: req.user_id
            }
        });

        const rest = pay.map(({number, secret_key, ...rest}) => rest)

        res.status(201).json({
            isSuccess: true,
            Message: "Successfully list my bills",
            bill: rest
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}