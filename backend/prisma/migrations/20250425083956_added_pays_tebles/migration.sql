/*
  Warnings:

  - You are about to drop the `Pays` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Pays" DROP CONSTRAINT "Pays_user_id_fkey";

-- DropTable
DROP TABLE "Pays";

-- CreateTable
CREATE TABLE "PayByCredit" (
    "id" TEXT NOT NULL,
    "cardholder_name" TEXT NOT NULL,
    "cardholder_last_name" TEXT NOT NULL,
    "card_number" TEXT NOT NULL,
    "expiration_month" TEXT NOT NULL,
    "expiration_year" TEXT NOT NULL,
    "security_code" TEXT NOT NULL,
    "payment_amount" TEXT NOT NULL,
    "is_payed" BOOLEAN NOT NULL DEFAULT false,
    "user_id" TEXT NOT NULL,
    "payed_At" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PayByCredit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PayByZaad" (
    "id" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "amount" TEXT NOT NULL,
    "secret_key" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "PayByZaad_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PayByEdahab" (
    "id" TEXT NOT NULL,
    "number" TEXT NOT NULL,
    "amount" TEXT NOT NULL,
    "secret_key" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "PayByEdahab_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PayByCredit_card_number_key" ON "PayByCredit"("card_number");

-- AddForeignKey
ALTER TABLE "PayByCredit" ADD CONSTRAINT "PayByCredit_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayByZaad" ADD CONSTRAINT "PayByZaad_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayByEdahab" ADD CONSTRAINT "PayByEdahab_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
