/*
  Warnings:

  - The `status` column on the `Bill` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "public"."BillAction" AS ENUM ('Paid', 'Unpaid', 'PartiallyPaid');

-- AlterTable
ALTER TABLE "public"."Bill" DROP COLUMN "status",
ADD COLUMN     "status" "public"."BillAction" NOT NULL DEFAULT 'Unpaid';
