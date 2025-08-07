/*
  Warnings:

  - You are about to drop the column `card_number` on the `PayByCredit` table. All the data in the column will be lost.
  - You are about to drop the column `expiration_month` on the `PayByCredit` table. All the data in the column will be lost.
  - You are about to drop the column `expiration_year` on the `PayByCredit` table. All the data in the column will be lost.
  - You are about to drop the column `security_code` on the `PayByCredit` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "public"."PayByCredit" DROP COLUMN "card_number",
DROP COLUMN "expiration_month",
DROP COLUMN "expiration_year",
DROP COLUMN "security_code",
ADD COLUMN     "stripe_payment_intent_id" TEXT;
