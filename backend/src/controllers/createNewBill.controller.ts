import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
import cron from "node-cron";

cron.schedule("0 0 1 * *", async () => {
  console.log("📅 Generating monthly bills...");

  const houses = await prisma.house.findMany();

  for (const house of houses) {
    await prisma.bill.create({
      data: {
        houseId: house.id,
        period: new Date(),
        amount: 25, 
        status: "Unpaid",
        dueDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
      },
    });
  }

  console.log(`✅ Created bills for ${houses.length} houses.`);
});

cron.schedule("0 0 * * *", async () => {
  console.log("🔍 Checking for overdue bills...");

  const overdueBills = await prisma.bill.findMany({
    where: {
      dueDate: { lt: new Date() },
      status: { not: "Paid" },
    },
  });

  for (const bill of overdueBills) {
    await prisma.bill.update({
      where: { id: bill.id },
      data: { isDebt: true },
    });
  }

  console.log(`⚠ Marked ${overdueBills.length} bills as debts.`);
});
