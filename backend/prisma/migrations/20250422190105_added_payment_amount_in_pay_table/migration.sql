/*
  Warnings:

  - Added the required column `payment_amount` to the `Pays` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Pays" ADD COLUMN     "payment_amount" TEXT NOT NULL;
