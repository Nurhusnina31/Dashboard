BEGIN;

ALTER TABLE "activity_logs" RENAME COLUMN "actor_id" TO "user_id";
ALTER TABLE "activity_logs" RENAME COLUMN "actor_name" TO "user_name";
ALTER TABLE "activity_logs" RENAME COLUMN "actor_role" TO "user_role";
ALTER TABLE "activity_logs" RENAME CONSTRAINT "activity_logs_actor_id_fkey" TO "activity_logs_user_id_fkey";
ALTER INDEX "activity_logs_actor_id_created_at_idx" RENAME TO "activity_logs_user_id_created_at_idx";

COMMIT;
