import { PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { IPay_bill_payload } from "../types/pay_bill.type";

const prisma = new PrismaClient();

export const payBill = async (req: authrequest, res: Response) => {
  try {
    const data: IPay_bill_payload = req.body;

    const parsedAmount = parseFloat(data.amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
        res.status(400).json({
            isSuccess: false,
            Message: "amount must be a positive number",
        });

        return;
    }

    const user = await prisma.users.findUnique({
      where: { id: req.user_id },
      include: { balance: true },
    });

    if (!user) {
        res.status(404).json({
            isSuccess: false,
            Message: "User not found!",
        });

        return;
    }

    const bill = await prisma.bill.findUnique({
      where: { id: data.billId },
      include: { payments: true },
    });

    if (!bill) {
        res.status(404).json({
            isSuccess: false,
            Message: "Bill not found!",
        });

        return;
    }

    if (bill.status === "Paid") {
        res.status(400).json({
            isSuccess: false,
            Message: "This bill is already paid",
        });

        return;
    }

    const totalPaid = bill.payments.reduce((sum, p) => sum + p.amount, 0);

    if (totalPaid + parsedAmount > bill.amount) {
        res.status(400).json({
            isSuccess: false,
            Message: `Payment exceeds bill amount. Remaining to pay: ${bill.amount - totalPaid}`,
        });

        return;
    }

    if (data.method === "Credit card") {
      if (!user.balance || user.balance.credit_balance < parsedAmount) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient credit card balance",
            });

            return;
      }
    } else if (data.method === "Zaad") {
      if (!user.balance || user.balance.zaad_balance < parsedAmount) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient Zaad balance",
            });

            return;
      }
    } else if (data.method === "Edahab") {
      if (!user.balance || user.balance.edahab_balance < parsedAmount) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient Edahab balance",
            });

            return;
      }
    }

    await prisma.payment.create({
      data: {
        billId: data.billId,
        userId: user.id,
        amount: parsedAmount,
        method: data.method,
        reference: data.reference,
      },
    });

    if (data.method === "Credit card") {
      await prisma.balance.update({
        where: { user_id: user.id },
        data: {
          credit_balance: { decrement: parsedAmount },
        },
      });
    } else if (data.method === "Zaad") {
      await prisma.balance.update({
        where: { user_id: user.id },
        data: {
          zaad_balance: { decrement: parsedAmount },
        },
      });
    } else if (data.method === "Edahab") {
      await prisma.balance.update({
        where: { user_id: user.id },
        data: {
          edahab_balance: { decrement: parsedAmount },
        },
      });
    }

    if (totalPaid + parsedAmount === bill.amount) {
      await prisma.bill.update({
        where: { id: data.billId },
        data: {
          status: "Paid",
          paidDate: new Date(),
        },
      });
    } else {
      await prisma.bill.update({
        where: { id: data.billId },
        data: {
          status: "PartiallyPaid",
        },
      });
    }

    res.status(201).json({
      isSuccess: true,
      Message: "The invoice has been paid successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      Message: "Oops! Something went wrong with the server!",
    });
  }
};

export const listAllBills = async (req: authrequest, res: Response) => {
  try {

    const user = await prisma.users.findFirst({
      where: {
        id: req.user_id
      },
      select: {
        first_name: true,
        last_name: true
      }
    });

    if(!user) {
      res.status(404).json({
        isSuccess: false,
        Message: "User not found!!"
      });

      return;
    }

    const bills = await prisma.bill.findMany({
      include: {
        payments: {
          select: {
            method: true,
            amount: true
          }
        }
      }
    });

    res.status(200).json({
      isSuccess: true,
      Message: "Bills list successfully",
      bill: bills,
      user: user
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      Message: "Oops! Something went wrong with the server!",
    });
  }
}
