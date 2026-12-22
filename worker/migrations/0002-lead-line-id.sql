-- Adds the optional LINE ID captured by the lead form.
-- Run once, BEFORE deploying the worker that writes it:
--   npx wrangler d1 execute icm-cms --remote --file=./migrations/0002-lead-line-id.sql  (from worker/)
ALTER TABLE leads ADD COLUMN line_id TEXT NOT NULL DEFAULT '';
