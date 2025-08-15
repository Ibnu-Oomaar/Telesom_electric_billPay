/*
  Warnings:

  - The `status` column on the `House` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "public"."HouseAction" AS ENUM ('Active', 'Inactive', 'UnderMaintenance', 'Archived');

-- AlterTable
ALTER TABLE "public"."House" DROP COLUMN "status",
ADD COLUMN     "status" "public"."HouseAction" NOT NULL DEFAULT 'Active';
