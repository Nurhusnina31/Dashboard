-- AlterTable
ALTER TABLE "devices" ADD COLUMN     "assigned_user_id" UUID;

-- CreateIndex
CREATE INDEX "idx_devices_assigned_user" ON "devices"("assigned_user_id");

-- AddForeignKey
ALTER TABLE "devices" ADD CONSTRAINT "devices_assigned_user_id_fkey" FOREIGN KEY ("assigned_user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
