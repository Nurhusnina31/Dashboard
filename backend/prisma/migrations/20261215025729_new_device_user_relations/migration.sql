BEGIN;

ALTER TABLE "devices"
  DROP CONSTRAINT IF EXISTS "devices_assigned_user_id_fkey";

DROP INDEX IF EXISTS "idx_devices_assigned_user";

ALTER TABLE "devices"
  RENAME COLUMN "assigned_user_id" TO "user_id";

ALTER TABLE "devices"
  ALTER COLUMN "user_id" SET NOT NULL;

CREATE INDEX "idx_devices_user" ON "devices"("user_id");

ALTER TABLE "devices"
  ADD CONSTRAINT "devices_user_id_fkey"
  FOREIGN KEY ("user_id") REFERENCES "users"("id")
  ON DELETE RESTRICT ON UPDATE CASCADE;

COMMIT;