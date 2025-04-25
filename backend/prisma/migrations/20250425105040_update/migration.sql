/*
  Warnings:

  - You are about to drop the column `payment_amount` on the `PayByCredit` table. All the data in the column will be lost.
  - Added the required column `amount` to the `PayByCredit` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `amount` on the `PayByEdahab` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `amount` on the `PayByZaad` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "Awakening" DROP CONSTRAINT "Awakening_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Comments" DROP CONSTRAINT "Comments_user_id_fkey";

-- DropForeignKey
ALTER TABLE "PayByCredit" DROP CONSTRAINT "PayByCredit_user_id_fkey";

-- DropForeignKey
ALTER TABLE "PayByEdahab" DROP CONSTRAINT "PayByEdahab_user_id_fkey";

-- DropForeignKey
ALTER TABLE "PayByZaad" DROP CONSTRAINT "PayByZaad_user_id_fkey";

-- AlterTable
ALTER TABLE "PayByCredit" DROP COLUMN "payment_amount",
ADD COLUMN     "amount" DOUBLE PRECISION NOT NULL;

-- AlterTable
ALTER TABLE "PayByEdahab" DROP COLUMN "amount",
ADD COLUMN     "amount" DOUBLE PRECISION NOT NULL;

-- AlterTable
ALTER TABLE "PayByZaad" DROP COLUMN "amount",
ADD COLUMN     "amount" DOUBLE PRECISION NOT NULL;

-- AddForeignKey
ALTER TABLE "Comments" ADD CONSTRAINT "Comments_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Awakening" ADD CONSTRAINT "Awakening_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayByCredit" ADD CONSTRAINT "PayByCredit_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayByZaad" ADD CONSTRAINT "PayByZaad_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PayByEdahab" ADD CONSTRAINT "PayByEdahab_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
