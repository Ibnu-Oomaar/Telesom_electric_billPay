/*
  Warnings:

  - You are about to drop the column `stripe_payment_intent_id` on the `PayByCredit` table. All the data in the column will be lost.
  - Added the required column `card_number` to the `PayByCredit` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expiration_month` to the `PayByCredit` table without a default value. This is not possible if the table is not empty.
  - Added the required column `expiration_year` to the `PayByCredit` table without a default value. This is not possible if the table is not empty.
  - Added the required column `security_code` to the `PayByCredit` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."PayByCredit" DROP COLUMN "stripe_payment_intent_id",
ADD COLUMN     "card_number" TEXT NOT NULL,
ADD COLUMN     "expiration_month" TEXT NOT NULL,
ADD COLUMN     "expiration_year" TEXT NOT NULL,
ADD COLUMN     "security_code" TEXT NOT NULL;
