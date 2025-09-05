import { BillAction, PrismaClient } from "@prisma/client";
import { authrequest } from "../../types/request";
import { Response } from "express";
import { startOfMonth, endOfMonth, format } from "date-fns";
const prisma = new PrismaClient();

export const statistics = async (req: authrequest, res: Response) => {
    try {

        const users = await prisma.users.count();
        const owners = await prisma.users.count({
            where: {
                haveHouse: true
            }
        });
        const houses = await prisma.house.count();
        const bills = await prisma.bill.aggregate({
            _sum: {
                amount: true
            }
        });
        const payments = await prisma.payment.aggregate({
            _sum: {
                amount: true
            }
        });

        res.status(200).json({
            isSuccess: true,
            Message: "Statistics list successfully",
            totalUsers: users,
            totalOwners: owners,
            totalhouses: houses,
            totalBill: bills,
            totalPayment: payments
        });
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const latestRegisters = async (req: authrequest, res: Response) => {
  try {

    const users = await prisma.users.findMany({
      where: {
        role: {
          not: "ADMIN"
        }
      },
      orderBy: {
        created_At: "desc"
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        haveHouse: true,
        profile: true,
        created_At: true
      },
      take: 5
    });

    res.status(200).json({
      isSuccess: true,
      Message: "Sucessfully list the latest users",
      users: users
    });
    
  } catch (error) {
    console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
  }
}

export const latestBills = async (req: authrequest, res: Response) => {
  try {

    const bills = await prisma.bill.findMany({
      where: {
        status: "Paid"
      },
      orderBy: {
        paidDate: "desc"
      },
      select: {
        id: true,
        status: true,
        amount: true,
        payments: {
          select: {
            amount: true,
          }
        }
      },
      take: 3
    });

    res.status(200).json({
      isSuccess: true,
      Message: "Sucessfully list the latest bills",
      bills: bills
    });
    
  } catch (error) {
    console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
  }
}

export const getMonthlyPayments = async (req: authrequest, res: Response) => {
  try {
    
    const now = new Date();

    const rows = await prisma.$queryRaw<
      { month: Date; total: number }[]
    >`
      SELECT
        date_trunc('month', "paymentDate") AS month,
        COALESCE(SUM(amount), 0)           AS total
      FROM "Payment"
      WHERE "paymentDate" >= date_trunc('month', CURRENT_DATE) - INTERVAL '4 months'
        AND "paymentDate" <  date_trunc('month', CURRENT_DATE) + INTERVAL '2 months'
      GROUP BY 1
      ORDER BY 1 ASC;
    `;

    const buckets: { month: string; total: number }[] = [];
    for (let i = -4; i <= 1; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const key = d.toISOString().slice(0, 7);
      const row = rows.find(r => r.month.toISOString().slice(0, 7) === key);
      buckets.push({
        month: key,
        total: row?.total ?? 0
      });
    }

    res.status(200).json({
      isSuccess: true,
      data: buckets
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      isSuccess: false,
      Message: "Opps! Something went wrong with the server!"
    });
  }
};


export const getBillsStatusDistribution = async (req: authrequest, res: Response) => {
  try {
  
    const base = new Date();
    const gte = startOfMonth(base);
    const lt  = endOfMonth(base);

    const grouped = await prisma.bill.groupBy({
      by: ["status"],
      where: {
        period: { gte, lte: lt },
      },
      _count: { _all: true },
    });

    const allStatuses: BillAction[] = ["Paid", "Unpaid", "PartiallyPaid"];
    const data = allStatuses.map(st => {
      const row = grouped.find(g => g.status === st);
      return { status: st, count: row?._count._all ?? 0 };
    });

    res.status(200).json({ 
        isSuccess: true, 
        data: data, 
        month: format(base, "yyyy-MM")
    });

  } catch (error) {
    console.log(error)
    res.status(500).json({
        isSuccess: false,
        Message: "Opps! Something went wrong with the server!"
    });
  }
};


