-- Infinity CoolMaster API — D1 schema.
-- Apply locally:  npm run db:local     Apply to production:  npm run db:remote
-- Safe to re-run: every statement is IF NOT EXISTS.

-- One row per editable entity, grouped by collection (see src/config/cms-schema.ts).
CREATE TABLE IF NOT EXISTS cms_content (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  collection TEXT    NOT NULL,
  "key"      TEXT    NOT NULL,
  seq        INTEGER NOT NULL DEFAULT 0,
  data       TEXT    NOT NULL, -- JSON matching the models in src/models/*
  updated_at TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (collection, "key")
);
CREATE INDEX IF NOT EXISTS cms_content_collection_seq
  ON cms_content (collection, seq);

-- Audit-request form submissions from the public site.
CREATE TABLE IF NOT EXISTS leads (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  company_name   TEXT NOT NULL,
  contact_person TEXT NOT NULL,
  email          TEXT NOT NULL,
  phone          TEXT NOT NULL DEFAULT '',
  line_id        TEXT NOT NULL DEFAULT '', -- optional; added by migrations/0002-lead-line-id.sql
  current_bill   TEXT NOT NULL DEFAULT '',
  industry       TEXT NOT NULL,
  status         TEXT NOT NULL DEFAULT 'new', -- new | contacted | qualified | won | lost
  created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
CREATE INDEX IF NOT EXISTS leads_created_at ON leads (created_at);

-- Failed admin logins, used to throttle password guessing.
CREATE TABLE IF NOT EXISTS login_failures (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip TEXT    NOT NULL,
  at INTEGER NOT NULL -- epoch milliseconds
);
CREATE INDEX IF NOT EXISTS login_failures_at ON login_failures (at);

-- People the owner has invited to the content manager. The owner's own login
-- is in the Worker's secrets, not here.
CREATE TABLE IF NOT EXISTS staff (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  email          TEXT    NOT NULL UNIQUE,
  name           TEXT    NOT NULL,
  access         TEXT    NOT NULL DEFAULT 'projects', -- projects | content
  can_leads      INTEGER NOT NULL DEFAULT 0,
  active         INTEGER NOT NULL DEFAULT 1,
  password_salt  TEXT,             -- null until the invite is accepted
  password_hash  TEXT,             -- keyed with AUTH_SECRET, see staffHash()
  session_no     INTEGER NOT NULL DEFAULT 1, -- raised to sign the person out
  invite_hash    TEXT,
  invite_expires INTEGER,          -- epoch milliseconds
  last_login_at  TEXT,
  created_at     TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Who changed what in the content manager.
CREATE TABLE IF NOT EXISTS activity_log (
  id     INTEGER PRIMARY KEY AUTOINCREMENT,
  at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  email  TEXT NOT NULL,
  action TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT ''
);
