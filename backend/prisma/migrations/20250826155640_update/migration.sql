/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `VerificationCode` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."VerificationCode" ADD COLUMN     "email" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "VerificationCode_email_key" ON "public"."VerificationCode"("email");
