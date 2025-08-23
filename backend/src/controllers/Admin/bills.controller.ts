import { BillAction, PrismaClient } from "@prisma/client";
import { authrequest } from "../../types/request";
import { Response } from "express";
import { ICreate_bill_cash_payload, ICreate_bill_for_owner_payload, ICreate_bill_payload, ICreate_bill_payload_push, IUpdate_bill_payload } from "../../types/bills.type";

const prisma = new PrismaClient();

export const createBill = async (req: authrequest, res: Response) => {
    try {

        const data: ICreate_bill_payload = req.body;

        if(!data.amount && !data.dueDate) {
            res.status(404).json({
                isSuccess: false,
                Messaeg: "All field are required"
            });

            return;
        }

        const houses = await prisma.house.findMany({
            where: {
                status: "Active"
            }
        });

        for(let house of houses) {
            await prisma.bill.create({
                data: {
                    houseId: house.id,
                    amount: data.amount,
                    dueDate: new Date(data.dueDate),
                    period: new Date(),
                    status: "Unpaid"
                }
            }); 
        }

        const overdueBills = await prisma.bill.findMany({
            where: {
                dueDate: { 
                    lt: new Date()
                },
                status: { 
                    not: "Paid" 
                }
            }
        });
        
        for (const bill of overdueBills) {
            await prisma.bill.update({
                where: { 
                    id: bill.id
                },
                data: { 
                    isDebt: true 
                }
            });
        }
            
        
        res.json({
            isSuccess: true, 
            Message: `Created bills for ${houses.length} houses. and Marked ${overdueBills.length} bills as debts.`,
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const createBillForOwner = async (req: authrequest, res: Response) => {
    try {

        const data: ICreate_bill_for_owner_payload = req.body;

        const houses = await prisma.house.findFirst({
            where: {
                id: data.houseId,
                status: "Active"
            }
        });

        if(!houses) {
            res.status(404).json({
                isSuccess: false,
                Message: "This house not found or not active"
            });

            return;
        }

        const billHouse = await prisma.bill.create({
            data: {
                houseId: data.houseId,
                amount: data.amount,
                dueDate: new Date(data.dueDate),
                period: new Date(),
                status: "Unpaid"
            }
        });

        await prisma.bill.findFirst({
            where: {
                id: billHouse.id,
                dueDate: { 
                    lt: new Date()
                },
                status: { 
                    not: "Paid" 
                }
            }
        });
        
        await prisma.bill.update({
            where: { 
                id: billHouse.id
            },
            data: { 
                isDebt: true 
            }
        });
            
        
        res.json({
            isSuccess: true, 
            Message: "Successfully create bill for this owner",
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const createBillCash = async (req: authrequest, res: Response) => {
    try {

        const data: ICreate_bill_cash_payload = req.body;

        const user = await prisma.users.findUnique({
            where: {
                phone_number: data.phone_number
            },
            include: {
                houses: true
            }
        });

        if(!user) {
            res.status(404).json({
                isSuccess: false,
                Message: "Owner not found!!"
            });

            return;
        }

        const house = await prisma.house.findFirst({
            where: {
                id: data.houseId
            }
        });

        if(!house) {
            res.status(404).json({
                isSuccess: false,
                Message: "House not found for this owner!"
            });

            return;
        }

        const findbill = await prisma.bill.findFirst({
            where: {
                id: data.billId
            }
        });

        if(!findbill) {
            res.status(404).json({
                isSuccess: false,
                Message: "bill not found!!"
            });

            return;
        }
        
        const bill = await prisma.bill.update({
            where: {
                id: findbill.id
            },
            data: {
                houseId: house?.id,
                amount: data.amount,
                dueDate: data.dueDate,
                period: new Date(),
                status: data.status
            }
        }); 

        await prisma.payment.create({
            data: {
                billId: bill.id,
                amount: data.amount,
                method: "Cash",
                userId: user.id
            }
        }); 
            
        
        res.json({
            isSuccess: true, 
            Message: `Successfully pay by cash`
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const getAllBills = async (req: authrequest, res: Response) => {
    try {

        const { status } = req.body;
        const page = req.query.page as string;
        const size = req.query.size as string;
        const skip = (+page - 1) * +size

        const bills = await prisma.bill.findMany({
            where: {
                status: status,
            },
            skip: skip,
            take: +size
        });

        const billsFormatted = bills.map(b => ({
            ...b,
            id: b.id.toString(),
            houseId: b.houseId.toString(),
            amount: b.amount.toString(),
        }));

        res.json({
            isSuccess: true,
            Message: "Successfully list all bills",
            bill: billsFormatted
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const getOwnerBill = async (req: authrequest, res: Response) => {

    try {

        const { status, id }: {status: BillAction, id: string}  = req.body;

        const page = req.query.page as string;
        const size = req.query.size as string;
        const skip = (+page - 1) * +size;

        const ownerBill = await prisma.bill.findMany({
            where: {
                houseId: id,
                status: status
            },
            skip: skip,
            take: +size
        });

        const billsFormatted = ownerBill.map(b => ({
            ...b,
            id: b.id.toString(),
            houseId: b.houseId.toString(),
            amount: b.amount.toString(),
        }));

        res.json({ 
            isSuccess: true,
            Message: "Successfuly list owner bill",
            bill: billsFormatted,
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

export const searchBill = async (req: authrequest, res: Response) => {
    try {

        const { id } = req.body;

        const bill = await prisma.bill.findUnique({ 
            where: {
                id: BigInt(id),
            }
        });

        if(!bill) {
            res.status(404).json({
                isSuccess: false,
                Message: "Bill not found!"
            });

            return;
        }

        const billFormatted = {
            ...bill,
            id: bill.id.toString(),
            houseId: bill.houseId.toString(),
            amount: bill.amount.toString(),
        };
    
        res.json({ 
            isSuccess: true,
            Message: "Successfully list bill search",
            bill: [billFormatted],
        });

    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const updateBill = async (req: authrequest, res: Response) => {
  try {

    const data: IUpdate_bill_payload = req.body;

    const bill = await prisma.bill.findUnique({ 
        where: {
            id: data.id 
        } 
    });

    if (!bill) {
        res.status(404).json({ 
            isSuccess: false,
            Message: "Bill not found!" 
        });

        return;
    }

    const updatedBill = await prisma.bill.update({
        where: { 
            id: data.id 
    },
        data: { 
            amount: data.amount,
            status: data.status,
            dueDate: data.dueDate,
            isDebt: data.isDebt,
            houseId: data.houseId 
        },
    });

    res.status(200).json({ 
        isSuccess: true,
        Message: "bill updated successfully"
    });

  } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};

export const deleteBill = async (req: authrequest, res: Response) => {
  try {

    const { id } = req.params;

    const bill = await prisma.bill.findUnique({ 
        where: { 
            id: +id 
        } 
    });

    if (!bill) {
        res.status(404).json({ 
            isSuccess: false,
            Message: "Bill not found!" 
        });

        return;
    }

    await prisma.bill.delete({ 
        where: { 
            id: +id 
        } 
    });

    res.status(200).json({ 
        isSuccess: true,
        Message: "Bill deleted successfully!" 
    });

  } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
};
