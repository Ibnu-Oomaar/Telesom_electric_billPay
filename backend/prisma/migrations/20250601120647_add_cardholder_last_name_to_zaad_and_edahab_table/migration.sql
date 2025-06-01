/*
  Warnings:

  - Added the required column `cardholder_last_name` to the `PayByEdahab` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cardholder_last_name` to the `PayByZaad` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PayByEdahab" ADD COLUMN     "cardholder_last_name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "PayByZaad" ADD COLUMN     "cardholder_last_name" TEXT NOT NULL;
