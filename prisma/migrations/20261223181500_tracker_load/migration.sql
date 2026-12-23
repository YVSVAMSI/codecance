-- Stop if an installation populated the unused table outside the app.
BEGIN;
LOCK TABLE "Attempt" IN ACCESS EXCLUSIVE MODE;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM "Attempt") THEN
    RAISE EXCEPTION 'Archive existing Attempt rows before removing the table';
  END IF;
END $$;
DROP TABLE "Attempt";

CREATE INDEX "Topic_createdBy_order_idx" ON "Topic" ("createdBy", "order");
DROP INDEX "Topic_isCustom_createdBy_idx";
CREATE INDEX "Pattern_createdBy_order_idx" ON "Pattern" ("createdBy", "order");
DROP INDEX "Pattern_isCustom_createdBy_idx";
CREATE INDEX "Question_userId_createdAt_idx" ON "Question" ("userId", "createdAt");
DROP INDEX "Question_userId_idx";
CREATE INDEX "Revision_userId_createdAt_idx" ON "Revision" ("userId", "createdAt");
DROP INDEX "Revision_userId_idx";
COMMIT;
