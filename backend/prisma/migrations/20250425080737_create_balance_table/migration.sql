/*
  Warnings:

  - You are about to drop the column `balance` on the `Users` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Users" DROP COLUMN "balance";

-- CreateTable
CREATE TABLE "Balance" (
    "id" TEXT NOT NULL,
    "credit_balance" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "zaad_balance" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "edahab_balance" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "user_id" TEXT NOT NULL,

    CONSTRAINT "Balance_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Balance_user_id_key" ON "Balance"("user_id");

-- AddForeignKey
ALTER TABLE "Balance" ADD CONSTRAINT "Balance_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
