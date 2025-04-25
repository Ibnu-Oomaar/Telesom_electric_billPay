-- DropForeignKey
ALTER TABLE "Balance" DROP CONSTRAINT "Balance_user_id_fkey";

-- DropIndex
DROP INDEX "Balance_user_id_key";

-- AddForeignKey
ALTER TABLE "Balance" ADD CONSTRAINT "Balance_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
