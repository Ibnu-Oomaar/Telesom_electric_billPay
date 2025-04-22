/*
  Warnings:

  - You are about to drop the column `created_at` on the `Awakening` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Awakening" DROP COLUMN "created_at",
ADD COLUMN     "created_At" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Pays" ADD COLUMN     "payed_At" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
