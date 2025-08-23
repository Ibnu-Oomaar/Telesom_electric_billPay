import { BillAction, PrismaClient } from "@prisma/client";
import { authrequest } from "../../types/request";
import { Response } from "express";
import { startOfMonth, endOfMonth } from "date-fns";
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

export const getMonthlyPayments = async (req: authrequest, res: Response) => {
  try {
    const months = 12;

    const rows = await prisma.$queryRaw<
      { month: Date; total: number }[]
    >`
      SELECT
        date_trunc('month', "paymentDate") AS month,
        COALESCE(SUM(amount), 0)           AS total
      FROM "Payment"
      WHERE "paymentDate" >= (CURRENT_DATE - INTERVAL '${months} months')
      GROUP BY 1
      ORDER BY 1 ASC;
    `;

    const now = new Date();
    const buckets: { month: string; total: number }[] = [];
    for (let i = months - 1; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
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
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const getBillsStatusDistribution = async (req: authrequest, res: Response) => {
  try {
    const monthParam = 6;
    const base = monthParam ? new Date(`${monthParam}-01`) : new Date();
    const gte = startOfMonth(base);
    const lt  = endOfMonth(base);

    const grouped = await prisma.bill.groupBy({
      by: ["status"],
      where: {
        period: { gte, lte: lt },
      },
      _count: { _all: true },
    });

    const allStatuses: BillAction[] = [];
    const data = allStatuses.map(st => {
      const row = grouped.find(g => g.status === st);
      return { status: st, count: row?._count._all ?? 0 };
    });

    res.status(200).json({ 
        isSuccess: true, 
        data: data, 
        month: gte.toISOString().slice(0, 7) 
    });

  } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}

export const getDebtsSummary = async (req: authrequest, res: Response) => {
  try {
    const months = 6;

    const fromDate = new Date();
    fromDate.setMonth(fromDate.getMonth() - months);

    const rows = await prisma.$queryRaw<
      { month: string; total_debtors: number; total_debt: number }[]
    >`
      WITH paid_per_bill AS (
        SELECT "billId", COALESCE(SUM(amount), 0) AS sum_paid
        FROM "Payment"
        WHERE "created_at" >= ${fromDate}
        GROUP BY "billId"
      )
      SELECT 
        TO_CHAR(b."created_at", 'YYYY-MM') AS month,
        COUNT(DISTINCT u.id)::int AS total_debtors,
        SUM(
          CASE
            WHEN b.status = 'Paid' THEN 0
            WHEN b.status = 'Unpaid' THEN b.amount
            WHEN b.status = 'PartiallyPaid' THEN b.amount - COALESCE(ppb.sum_paid, 0)
            ELSE 0
          END
        )::float AS total_debt
      FROM "Bill" b
      JOIN "House" h ON h.id = b."houseId"
      JOIN "Users" u ON u.id = h."ownerId"
      LEFT JOIN paid_per_bill ppb ON ppb."billId" = b.id
      WHERE b."created_at" >= ${fromDate}
      GROUP BY month
      ORDER BY month;
    `;

    res.status(200).json({ 
        isSuccess: true, 
        data: rows 
    });

  } catch (error) {
        console.log(error)
        res.status(500).json({
            isSuccess: false,
            Message: "Opps! Something went wrong with the server!"
        });
    }
}


