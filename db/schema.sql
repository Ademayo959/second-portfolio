-- Blog schema. Run with `npm run db:setup` (safe to run more than once).

CREATE TABLE IF NOT EXISTS posts (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug          text NOT NULL UNIQUE,
  title         text NOT NULL,
  excerpt       text NOT NULL DEFAULT '',
  content       text NOT NULL DEFAULT '',
  cover_image   text,
  published     boolean NOT NULL DEFAULT false,
  published_at  timestamptz,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS posts_published_idx
  ON posts (published, published_at DESC);

-- Uploaded images are stored in Postgres so the blog needs nothing besides Neon.
CREATE TABLE IF NOT EXISTS images (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type  text NOT NULL,
  data          bytea NOT NULL,
  size          integer NOT NULL,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Failed admin logins, used to lock out password guessing.
CREATE TABLE IF NOT EXISTS admin_login_attempts (
  key              text PRIMARY KEY,
  failures         integer NOT NULL,
  first_failed_at  timestamptz NOT NULL
);
