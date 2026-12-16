/*
  Warnings:

  - You are about to drop the column `device_code` on the `devices` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "devices_device_code_key";

-- AlterTable
ALTER TABLE "devices" DROP COLUMN "device_code";

-- CreateTable
CREATE TABLE "parameter_thresholds" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "parameter_key" VARCHAR(32) NOT NULL,
    "standard_key" VARCHAR(64) NOT NULL,
    "unit" VARCHAR(24),
    "averaging_period_seconds" INTEGER,
    "status" VARCHAR(32) NOT NULL,
    "min_inclusive" DECIMAL(14,6) NOT NULL,
    "max_exclusive" DECIMAL(14,6),
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "parameter_thresholds_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "parameter_thresholds_parameter_key_standard_key_min_inclusi_key" ON "parameter_thresholds"("parameter_key", "standard_key", "min_inclusive");
