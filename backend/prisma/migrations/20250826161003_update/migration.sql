/*
  Warnings:

  - You are about to drop the column `email` on the `VerificationCode` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "public"."VerificationCode_email_key";

-- AlterTable
ALTER TABLE "public"."VerificationCode" DROP COLUMN "email";
