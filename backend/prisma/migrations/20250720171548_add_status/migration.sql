/*
  Warnings:

  - Added the required column `status` to the `PayByCredit` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `PayByEdahab` table without a default value. This is not possible if the table is not empty.
  - Added the required column `status` to the `PayByZaad` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PayByCredit" ADD COLUMN     "status" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "PayByEdahab" ADD COLUMN     "status" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "PayByZaad" ADD COLUMN     "status" TEXT NOT NULL;
