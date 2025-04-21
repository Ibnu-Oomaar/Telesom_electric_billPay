/*
  Warnings:

  - You are about to drop the `Pay` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Pay" DROP CONSTRAINT "Pay_user_id_fkey";

-- DropTable
DROP TABLE "Pay";

-- CreateTable
CREATE TABLE "Pays" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "cardholder_name" TEXT NOT NULL,
    "cardholder_last_name" TEXT NOT NULL,
    "card_number" TEXT NOT NULL,
    "expiration_month" INTEGER NOT NULL,
    "expiration_year" INTEGER NOT NULL,
    "security_code" INTEGER NOT NULL,
    "is_payed" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Pays_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Pays_card_number_key" ON "Pays"("card_number");

-- AddForeignKey
ALTER TABLE "Pays" ADD CONSTRAINT "Pays_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
