import { BillAction, PrismaClient } from "@prisma/client";
import { authrequest } from "../types/request";
import { Response } from "express";
import { IPay_bill_payload } from "../types/pay_bill.type";

const prisma = new PrismaClient();

export const payBill = async (req: authrequest, res: Response) => {
  try {
    const data: IPay_bill_payload = req.body;

    if (isNaN(data.amount) || data.amount <= 0) {
        res.status(400).json({
            isSuccess: false,
            Message: "amount must be a positive number",
        });

        return;
    }

    const user = await prisma.users.findUnique({
      where: { 
          phone_number: data.phone_number 
      },
      include: { 
          balance: true 
      },
    });

    if (!user) {
        res.status(404).json({
            isSuccess: false,
            Message: "User not found!",
        });

        return;
    }

    const bill = await prisma.bill.findUnique({
      where: { 
          id: data.billId 
      },
      include: { 
        payments: true 
      },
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

    if (totalPaid + data.amount > bill.amount) {
        res.status(400).json({
            isSuccess: false,
            Message: `Payment exceeds bill amount. Remaining to pay: $${bill.amount - totalPaid}`,
        });

        return;
    }

    if (data.method === "Credit card") {
      if (!user.balance || user.balance.credit_balance < data.amount) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient credit card balance",
            });

            return;
      }
    } else if (data.method === "Zaad") {
      if (!user.balance || user.balance.zaad_balance < data.amount) {
            res.status(400).json({
                isSuccess: false,
                Message: "Insufficient Zaad balance",
            });

            return;
      }
    } else if (data.method === "Edahab") {
      if (!user.balance || user.balance.edahab_balance < data.amount) {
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
        amount: data.amount,
        method: data.method,
        reference: data.reference,
      },
    });

    if (data.method === "Credit card") {
      await prisma.balance.update({
        where: { user_id: user.id },
        data: {
          credit_balance: { decrement: data.amount },
        },
      });
    } else if (data.method === "Zaad") {
      await prisma.balance.update({
        where: { user_id: user.id },
        data: {
          zaad_balance: { decrement: data.amount },
        },
      });
    } else if (data.method === "Edahab") {
      await prisma.balance.update({
        where: { user_id: user.id },
        data: {
          edahab_balance: { decrement: data.amount },
        },
      });
    }

    if (totalPaid + data.amount === bill.amount) {
      await prisma.bill.update({
        where: { id: data.billId },
        data: {
          status: "Paid",
          paidDate: new Date(),
          isDebt: false,
        },
      });
    } else {
      await prisma.bill.update({
        where: { id: data.billId },
        data: {
          status: "PartiallyPaid",
          paidDate: new Date()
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

export const listMyAllBills = async (req: authrequest, res: Response) => {
  try {

    const { status } = req.params;

    const page = req.query.page as string;
    const size = req.query.size as string;
    const skip = (+page - 1) * +size;

    const houseOwner = await prisma.house.findMany({
      where: {
        ownerId: req.user_id
      }
    });

    const bills: any[] = [];

    for(let house of houseOwner) {
      const houseBills = await prisma.bill.findMany({
      where: {
        houseId: house.id,
        status: status as BillAction
      },
      include: {
        payments: {
          select: {
            method: true,
            amount: true
          }
        }
      },
      skip: skip,
      take: +size
    });

    bills.push(...houseBills);
    }

    res.status(200).json({
      isSuccess: true,
      Message: "Bills list successfully",
      bill: bills
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      Message: "Oops! Something went wrong with the server!",
    });
  }
}

export const myAllStatisticsBills = async (req: authrequest, res: Response) => {
  try {
    
    const now = new Date();
    const userId = req.user_id;

    const rows = await prisma.$queryRaw<
      { month: Date; total: number }[]
    >`
      SELECT
        date_trunc('month', "paymentDate") AS month,
        COALESCE(SUM(amount), 0) AS total
      FROM "Payment"
      WHERE "userId" = ${userId}
        AND "paymentDate" >= date_trunc('month', CURRENT_DATE) - INTERVAL '5 months'
        AND "paymentDate" <  date_trunc('month', CURRENT_DATE) + INTERVAL '1 month'
      GROUP BY 1
      ORDER BY 1 ASC;
    `;

    const buckets: { month: string; amount: number }[] = [];
    for (let i = -5; i <= 0; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const monthName = d.toLocaleString("en-US", { month: "long" });

      const row = rows.find(r =>
        r.month.toISOString().slice(0, 7) === d.toISOString().slice(0, 7)
      );

      buckets.push({
        month: monthName,
        amount: row?.total ?? 0
      });
    }

    res.status(200).json({
      isSuccess: true,
      Message: "Statistics fetched successfully",
      data: buckets
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      Message: "Oops! Something went wrong with the server!"
    });
  }
};
