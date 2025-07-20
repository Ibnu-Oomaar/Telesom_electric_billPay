/*
  Warnings:

  - You are about to drop the column `status` on the `PayByCredit` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `PayByEdahab` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `PayByZaad` table. All the data in the column will be lost.
  - Added the required column `method` to the `PayByCredit` table without a default value. This is not possible if the table is not empty.
  - Added the required column `method` to the `PayByEdahab` table without a default value. This is not possible if the table is not empty.
  - Added the required column `method` to the `PayByZaad` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PayByCredit" DROP COLUMN "status",
ADD COLUMN     "method" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "PayByEdahab" DROP COLUMN "status",
ADD COLUMN     "method" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "PayByZaad" DROP COLUMN "status",
ADD COLUMN     "method" TEXT NOT NULL;
