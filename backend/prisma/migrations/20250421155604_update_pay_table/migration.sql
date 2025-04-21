/*
  Warnings:

  - You are about to drop the column `full_name` on the `Pay` table. All the data in the column will be lost.
  - Added the required column `cardholderName` to the `Pay` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Pay" DROP COLUMN "full_name",
ADD COLUMN     "cardholderName" TEXT NOT NULL;
