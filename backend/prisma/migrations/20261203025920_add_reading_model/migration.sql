-- CreateTable
CREATE TABLE "readings" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "device_id" UUID NOT NULL,
    "recorded_at" TIMESTAMPTZ NOT NULL,
    "pm25" DECIMAL(8,3),
    "pm10" DECIMAL(8,3),
    "co" DECIMAL(8,3),
    "no2" DECIMAL(8,3),
    "o3" DECIMAL(8,3),
    "so2" DECIMAL(8,3),
    "temperature" DECIMAL(6,2),
    "humidity" DECIMAL(6,2),
    "pressure" DECIMAL(8,2),
    "wind_speed" DECIMAL(7,3),
    "wind_direction" DECIMAL(6,2),
    "aqi" DECIMAL(8,2),
    "aqi_key" VARCHAR(50),
    "aqi_message" VARCHAR(255),
    "raw_values" JSONB,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "readings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_reading_device_time" ON "readings"("device_id", "recorded_at" DESC);

-- CreateIndex
CREATE INDEX "idx_reading_time" ON "readings"("recorded_at" DESC);

-- AddForeignKey
ALTER TABLE "readings" ADD CONSTRAINT "readings_device_id_fkey" FOREIGN KEY ("device_id") REFERENCES "devices"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
