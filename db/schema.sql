-- MOVE HR System — database move_hr (Neon)
-- Used by the HR department only. Staff do not log in: HR records leave and attendance for them.
-- Guarantees enforced in the database:
--   * a locked payroll run and its payslips can never be edited or deleted (only Master Admin may unlock the run itself)
--   * one attendance row per staff per day, one payslip per staff per run, one run per month

CREATE TABLE IF NOT EXISTS users (
  id serial PRIMARY KEY,
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  name text NOT NULL,
  role text NOT NULL CHECK (role IN ('MA', 'HOD', 'EXEC')),   -- Master Admin · HR Head of Department · HR Executive
  position text,                                              -- free-text job title
  reports_to text,
  phone text,
  email text,
  active boolean NOT NULL DEFAULT true,
  must_change boolean NOT NULL DEFAULT false,
  created_by text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_by text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS staff (
  id serial PRIMARY KEY,
  staff_no text UNIQUE NOT NULL,                 -- MS-0002 (from the source app) or HR-0001 (created here)
  name text NOT NULL,
  ic_no text, dob date, gender text CHECK (gender IN ('M', 'F')),
  nationality text NOT NULL DEFAULT 'MY' CHECK (nationality IN ('MY', 'PR', 'FW')),     -- Malaysian · Permanent resident · Foreign worker
  marital text NOT NULL DEFAULT 'single' CHECK (marital IN ('single', 'married_nw', 'married_w')),   -- PCB category 1 / 2 / 3
  children int NOT NULL DEFAULT 0 CHECK (children BETWEEN 0 AND 20),
  phone text, email text, address text,
  emergency text,
  dept text NOT NULL DEFAULT 'ADMINISTRATION',
  position text,
  reports_to text,                               -- staff_no of the direct superior
  emp_type text NOT NULL DEFAULT 'perm' CHECK (emp_type IN ('perm', 'contract', 'part', 'intern')),
  status text NOT NULL DEFAULT 'probation' CHECK (status IN ('probation', 'active', 'resigned')),
  join_date date, confirm_date date, end_date date,
  basic numeric(12,2) NOT NULL DEFAULT 0 CHECK (basic >= 0),
  allowance numeric(12,2) NOT NULL DEFAULT 0 CHECK (allowance >= 0),
  bank_name text, bank_acc text,
  epf_no text, socso_no text, tax_no text,
  al_days int CHECK (al_days IS NULL OR al_days BETWEEN 0 AND 60),   -- annual leave override, NULL = Employment Act minimum by years of service
  source text NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'accounting', 'sales', 'production')),
  ext_user text,                                 -- username in the source app
  ext_active boolean,                            -- account active in the source app
  synced_at timestamptz,
  notes text,
  created_by text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS staff_ext ON staff (source, ext_user) WHERE ext_user IS NOT NULL;

CREATE TABLE IF NOT EXISTS leaves (
  id serial PRIMARY KEY,
  staff_id int NOT NULL REFERENCES staff(id),
  type text NOT NULL CHECK (type IN ('AL', 'SL', 'HL', 'ML', 'PL', 'UL', 'CL', 'RL')),   -- RL = replacement leave, CL = compassionate
  from_date date NOT NULL,
  to_date date NOT NULL,
  days numeric(5,1) NOT NULL CHECK (days > 0),
  reason text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
  created_by text,
  decided_by text, decided_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (to_date >= from_date)
);
CREATE INDEX IF NOT EXISTS leaves_staff ON leaves (staff_id, from_date);

CREATE TABLE IF NOT EXISTS attendance (
  id serial PRIMARY KEY,
  staff_id int NOT NULL REFERENCES staff(id),
  adate date NOT NULL,
  time_in time, time_out time,
  status text NOT NULL CHECK (status IN ('present', 'late', 'absent', 'half', 'leave', 'off', 'ph')),
  ot_normal numeric(5,2) NOT NULL DEFAULT 0 CHECK (ot_normal BETWEEN 0 AND 24),
  ot_rest numeric(5,2) NOT NULL DEFAULT 0 CHECK (ot_rest BETWEEN 0 AND 24),
  ot_ph numeric(5,2) NOT NULL DEFAULT 0 CHECK (ot_ph BETWEEN 0 AND 24),
  note text,
  updated_by text,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (staff_id, adate)
);

CREATE TABLE IF NOT EXISTS holidays (
  hdate date PRIMARY KEY,
  name text NOT NULL
);

CREATE TABLE IF NOT EXISTS payroll_runs (
  id serial PRIMARY KEY,
  month text UNIQUE NOT NULL CHECK (month ~ '^\d{4}-(0[1-9]|1[0-2])$'),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'locked')),
  created_by text, created_at timestamptz NOT NULL DEFAULT now(),
  locked_by text, locked_at timestamptz
);

CREATE TABLE IF NOT EXISTS payslips (
  id serial PRIMARY KEY,
  run_id int NOT NULL REFERENCES payroll_runs(id),
  staff_id int NOT NULL REFERENCES staff(id),
  snap jsonb NOT NULL,                           -- staff details as printed (name, no, dept, position, IC, bank, EPF / SOCSO / tax no)
  basic numeric(12,2) NOT NULL, allowance numeric(12,2) NOT NULL DEFAULT 0,
  ot_pay numeric(12,2) NOT NULL DEFAULT 0, bonus numeric(12,2) NOT NULL DEFAULT 0, other_add numeric(12,2) NOT NULL DEFAULT 0,
  unpaid_days numeric(5,1) NOT NULL DEFAULT 0, unpaid_ded numeric(12,2) NOT NULL DEFAULT 0, other_ded numeric(12,2) NOT NULL DEFAULT 0,
  gross numeric(12,2) NOT NULL,
  epf_ee numeric(12,2) NOT NULL, epf_er numeric(12,2) NOT NULL,
  socso_ee numeric(12,2) NOT NULL, socso_er numeric(12,2) NOT NULL,
  eis_ee numeric(12,2) NOT NULL, eis_er numeric(12,2) NOT NULL,
  pcb numeric(12,2) NOT NULL,
  net numeric(12,2) NOT NULL,
  inputs jsonb NOT NULL DEFAULT '{}',            -- OT hours, proration days, manual items, labels
  note text,
  UNIQUE (run_id, staff_id)
);

CREATE TABLE IF NOT EXISTS audit (
  id serial PRIMARY KEY,
  at timestamptz NOT NULL DEFAULT now(),
  who text, action text NOT NULL, detail text
);

-- ---------- locked payroll is read-only ----------
CREATE OR REPLACE FUNCTION slip_guard() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE st text;
BEGIN
  SELECT status INTO st FROM payroll_runs WHERE id = COALESCE(NEW.run_id, OLD.run_id);
  IF st = 'locked' THEN RAISE EXCEPTION 'payroll_locked'; END IF;
  IF TG_OP = 'UPDATE' AND NEW.run_id <> OLD.run_id THEN
    SELECT status INTO st FROM payroll_runs WHERE id = OLD.run_id;
    IF st = 'locked' THEN RAISE EXCEPTION 'payroll_locked'; END IF;
  END IF;
  RETURN COALESCE(NEW, OLD);
END $$;
DROP TRIGGER IF EXISTS slip_guard ON payslips;
CREATE TRIGGER slip_guard BEFORE INSERT OR UPDATE OR DELETE ON payslips FOR EACH ROW EXECUTE FUNCTION slip_guard();

CREATE OR REPLACE FUNCTION run_guard() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' AND OLD.status = 'locked' THEN RAISE EXCEPTION 'payroll_locked'; END IF;
  RETURN COALESCE(NEW, OLD);
END $$;
DROP TRIGGER IF EXISTS run_guard ON payroll_runs;
CREATE TRIGGER run_guard BEFORE DELETE ON payroll_runs FOR EACH ROW EXECUTE FUNCTION run_guard();

-- ---------- starter settings ----------
INSERT INTO settings (key, value, updated_by) VALUES
  ('company', '{"name":"MOVE INDUSTRIAL TECHNOLOGY SDN BHD","reg":"","address":"","epfEmployerNo":"","socsoEmployerNo":"","taxEmployerNo":""}', 'system'),
  ('work', '{"start":"09:00","end":"18:00","grace":10,"dayDivisor":26,"dayHours":8,"otNormal":1.5,"otRest":2,"otPh":3,"restDays":[0]}', 'system')
ON CONFLICT (key) DO NOTHING;

-- Public holidays are entered by HR in Settings (national + Negeri Sembilan state holidays each year).

-- ---------- one staff no. per person across all MOVE apps (migration: MIT numbers) ----------
-- staff_no is now MIT-C0001 / MIT-M0002 / MIT-B0003: one running number for the whole company,
-- letter = C founding team / M management / B staff / I part-time / T commission-only sales partner or trial.
-- A person can have accounts in several apps; each account is linked here, so the same person is never registered twice.
CREATE TABLE IF NOT EXISTS staff_accounts (
  id serial PRIMARY KEY,
  staff_id int NOT NULL REFERENCES staff(id) ON DELETE CASCADE,
  app text NOT NULL,                             -- accounting / sales / production / aftersales
  username text NOT NULL,                        -- login in that app
  active boolean,
  synced_at timestamptz,
  UNIQUE (app, username)
);
CREATE INDEX IF NOT EXISTS staff_accounts_staff ON staff_accounts (staff_id);
-- the running number can never be used twice, whatever the letter
DROP INDEX IF EXISTS staff_mit_seq;
CREATE UNIQUE INDEX IF NOT EXISTS staff_mit_seq2 ON staff ((substring(staff_no from '^MIT-[CMBIT]([0-9]+)$'))) WHERE staff_no ~ '^MIT-[CMBIT][0-9]+$';
ALTER TABLE staff DROP CONSTRAINT IF EXISTS staff_source_check;
ALTER TABLE staff ADD CONSTRAINT staff_source_check CHECK (source IN ('manual', 'accounting', 'sales', 'production', 'aftersales'));

-- ---------- HR user levels and per-user functions; freelance staff numbers (migration 003) ----------
-- Levels: MA · HOD · MANAGER · SUPERVISOR · EXECUTIVE · ASSISTANT · INTERN. A HOD creates users below HOD and chooses
-- their functions (funcs; NULL = the level's defaults in lib/perms.js). Every HR user is a registered staff member (staff_no).
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
UPDATE users SET role = 'EXECUTIVE' WHERE role = 'EXEC';
ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('MA', 'HOD', 'MANAGER', 'SUPERVISOR', 'EXECUTIVE', 'ASSISTANT', 'INTERN'));
ALTER TABLE users ADD COLUMN IF NOT EXISTS funcs text[];
ALTER TABLE users ADD COLUMN IF NOT EXISTS staff_no text;
CREATE UNIQUE INDEX IF NOT EXISTS users_staff_no ON users (staff_no) WHERE staff_no IS NOT NULL;
-- Freelance: MIT-F0001 … on its own running number, outside the company sequence and headcount
ALTER TABLE staff DROP CONSTRAINT IF EXISTS staff_emp_type_check;
ALTER TABLE staff ADD CONSTRAINT staff_emp_type_check CHECK (emp_type IN ('perm', 'contract', 'part', 'intern', 'freelance'));
CREATE UNIQUE INDEX IF NOT EXISTS staff_mit_free ON staff ((substring(staff_no from '^MIT-F([0-9]+)$'))) WHERE staff_no ~ '^MIT-F[0-9]+$';

-- ---------- Full name + nickname (migration 004) ----------
-- name = full name (IC / passport); nickname = what the other MOVE systems print on quotations, invoices and reports (with the Staff ID)
ALTER TABLE staff ADD COLUMN IF NOT EXISTS nickname text;

-- 005: new-staff registration — Save draft → Submit → HOD / Master Admin approves (Staff ID issued at approval).
-- Only reg_status = 'approved' rows are in the staff list, payroll and the other MOVE apps. 'deleted' keeps the record and number.
ALTER TABLE staff ALTER COLUMN staff_no DROP NOT NULL;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS reg_status text NOT NULL DEFAULT 'approved';
ALTER TABLE staff DROP CONSTRAINT IF EXISTS staff_reg_status_check;
ALTER TABLE staff ADD CONSTRAINT staff_reg_status_check CHECK (reg_status IN ('draft', 'submitted', 'approved', 'rejected', 'deleted'));
ALTER TABLE staff ADD COLUMN IF NOT EXISTS reg_kind text;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS reg_note text;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS submitted_by text;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS submitted_at timestamptz;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS approved_by text;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS approved_at timestamptz;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS deleted_by text;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS deleted_at timestamptz;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS deleted_reason text;
ALTER TABLE staff DROP CONSTRAINT IF EXISTS staff_no_when_approved;
ALTER TABLE staff ADD CONSTRAINT staff_no_when_approved CHECK (reg_status NOT IN ('approved', 'deleted') OR staff_no IS NOT NULL);

-- One-time password-reset links sent by email (only the token's SHA-256 hash is stored).
CREATE TABLE IF NOT EXISTS password_resets (
  id serial PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash text UNIQUE NOT NULL,
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS password_resets_user_idx ON password_resets (user_id, created_at);

-- Wrong sign-in attempts (kept 1 day; IP stored only as a hash)
CREATE TABLE IF NOT EXISTS login_fails (
  id   bigserial PRIMARY KEY,
  ukey text NOT NULL,
  ip   text NOT NULL DEFAULT '',
  at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS login_fails_at ON login_fails (at);

-- 006: C Level access. On a type-C staff record HR chooses the systems (all / selected) and approve / edit rights.
-- Their one password is a users row with clevel = true (username = Staff ID, c_staff = Staff ID); other systems sign them in via /api/c-auth.
ALTER TABLE staff ADD COLUMN IF NOT EXISTS c_scope text CHECK (c_scope IN ('all', 'selected'));
ALTER TABLE staff ADD COLUMN IF NOT EXISTS c_apps text[];
ALTER TABLE staff ADD COLUMN IF NOT EXISTS c_approve boolean NOT NULL DEFAULT false;
ALTER TABLE staff ADD COLUMN IF NOT EXISTS c_edit boolean NOT NULL DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS clevel boolean NOT NULL DEFAULT false;
ALTER TABLE users ADD COLUMN IF NOT EXISTS c_staff text;
CREATE UNIQUE INDEX IF NOT EXISTS users_c_staff ON users (c_staff) WHERE c_staff IS NOT NULL;
