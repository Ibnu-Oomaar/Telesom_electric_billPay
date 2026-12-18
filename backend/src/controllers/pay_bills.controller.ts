import { authrequest } from "../types/request";
import { Response } from "express";
import { IPay_bill_payload } from "../types/pay_bill.type";
import PDFDocument from "pdfkit";
import { prisma } from "../lib/prisma";
import { BillAction } from "../../generated/prisma/enums";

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
      orderBy: {
        paidDate: "desc"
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

    const payments = await prisma.payment.findMany({
      where: {
        userId: userId,
        paymentDate: {
          gte: new Date(now.getFullYear(), now.getMonth() - 5, 1),
          lt: new Date(now.getFullYear(), now.getMonth() + 1, 1)
        },
      },
      select: {
        paymentDate: true,
        amount: true
      },
      orderBy: {
        paymentDate: "asc"
      },
    });

    const buckets: { month: string; amount: number }[] = [];
    for (let i = -5; i <= 0; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const monthKey = d.toISOString().slice(0, 7);
      const monthName = d.toLocaleString("en-US", { month: "long" });

      const amount = payments.filter(p => p.paymentDate.toISOString().slice(0, 7) === monthKey).reduce((sum, p) => sum + p.amount, 0);

      buckets.push({
        month: monthName,
        amount: amount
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

export const downloadBillPdf = async (req: authrequest, res: Response) => {
  try {
    const { billId } = req.params;

    const bill = await prisma.bill.findUnique({
      where: { 
        id: billId 
      },
      include: {
        house: { 
          include: { 
            owner: {
              select: {
                first_name: true,
                last_name: true
              }
            } 
          } 
        },
        payments: true,
      }
    });

    if (!bill) {
      res.status(404).json({ 
        isSuccess: false,
        Message: "Bill not found!" 
      });

      return;
    }

    const user = bill.house.owner;
    const totalPaid = bill.payments.reduce((sum, p) => sum + p.amount, 0);

    const doc = new PDFDocument({ margin: 50 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=bill_${bill.id}.pdf`);
    doc.pipe(res);

    doc.fontSize(20).fillColor("black").text("Telesom", 50, 50, { continued: true });
    doc.fillColor("red").text("Pay");
    doc.fillColor("black").fontSize(16).text("RECEIPT VOUCHER", { align: "right" });
    doc.fontSize(8).text("Reliable energy you can trust", { align: "right" });

    doc.moveDown(2);

    const boxY = 150;
    doc.fontSize(12).fillColor("black");
    doc.text(`Invoice No: ${bill.id}`, 50, boxY);
    doc.text(`Bill Amount: $${bill.amount}`, 50, boxY + 40);
    doc.text(`Paid: ${totalPaid}`, 50, boxY + 80);
    doc.text(`Discount: __________`, 50, boxY + 120);

    doc.moveDown(5);

    doc.text(`Customer Name: ${user?.first_name} ${user?.last_name}`);
    doc.text(`Amount in Words: $${totalPaid}`);
    doc.moveDown();

    const methods = ["Credit-card", "Zaad", "Edahab", "Cash"];
    methods.forEach((m) => {
      const checked = bill.payments.some(p => p.method === m);
      doc.text(`${checked ? "-" : " "} ${m}`);
    });

    if (bill.status === "Unpaid") {
      doc.text(`
      masuul adaa ka ah wixii ka yimaada gurigaaga dhexdiisa Dogniin! Fara fareynta saacadawaa ganaax lacageed iyo adeega electrika oo lagaa jari doono Fadlan ku bixi biilka 5 maalmood gudahood, hadii aad ku bixin weydo mudadaas waa lagaa jarayaa korontada mahadsanid.
        FG: fadlan macmiil ku bixi biilka merchant numberada shirkada ee kala ah:
        Edahab: 56626
        Zaad: 500409
        `, {align: "center"});
      }

    doc.moveDown(2);
    doc.fontSize(12).text("TELESOMPAY COMPANY", { align: "center" });
    doc.fontSize(10).text(`${new Date().toLocaleDateString()} - Hargeisa, Somaliland`, { align: "center" });
    doc.text("Call center: 2033, E: TelesomPay@gmail.com", { align: "center" });

    doc.end();

  } catch (error) {
      console.log(error);
      res.status(500).json({
          isSuccess: false,
          Message: "Opps! Something went wrong with the server!"
      });
    }
};
