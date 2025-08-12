/*
  Warnings:

  - You are about to drop the `PayByCredit` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PayByEdahab` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `PayByZaad` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."PayByCredit" DROP CONSTRAINT "PayByCredit_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."PayByEdahab" DROP CONSTRAINT "PayByEdahab_user_id_fkey";

-- DropForeignKey
ALTER TABLE "public"."PayByZaad" DROP CONSTRAINT "PayByZaad_user_id_fkey";

-- DropTable
DROP TABLE "public"."PayByCredit";

-- DropTable
DROP TABLE "public"."PayByEdahab";

-- DropTable
DROP TABLE "public"."PayByZaad";

-- CreateTable
CREATE TABLE "public"."House" (
    "id" TEXT NOT NULL,
    "meterNumber" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "houseNumber" TEXT,
    "floors" INTEGER,
    "status" TEXT NOT NULL DEFAULT 'Active',
    "ownerId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "House_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Bill" (
    "id" TEXT NOT NULL,
    "houseId" TEXT NOT NULL,
    "period" TIMESTAMP(3) NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Unpaid',
    "dueDate" TIMESTAMP(3) NOT NULL,
    "paidDate" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Bill_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Payment" (
    "id" TEXT NOT NULL,
    "billId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "method" TEXT NOT NULL,
    "paymentDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reference" TEXT,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "House_meterNumber_key" ON "public"."House"("meterNumber");

-- AddForeignKey
ALTER TABLE "public"."House" ADD CONSTRAINT "House_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "public"."Users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Bill" ADD CONSTRAINT "Bill_houseId_fkey" FOREIGN KEY ("houseId") REFERENCES "public"."House"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Payment" ADD CONSTRAINT "Payment_billId_fkey" FOREIGN KEY ("billId") REFERENCES "public"."Bill"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Payment" ADD CONSTRAINT "Payment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
