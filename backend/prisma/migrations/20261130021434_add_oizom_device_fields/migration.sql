/*
  Warnings:

  - A unique constraint covering the columns `[oizom_device_id]` on the table `devices` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "devices" ADD COLUMN     "device_type" VARCHAR(100),
ADD COLUMN     "oizom_device_id" VARCHAR(100);

-- CreateIndex
CREATE UNIQUE INDEX "devices_oizom_device_id_key" ON "devices"("oizom_device_id");
