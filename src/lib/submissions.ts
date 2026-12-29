import fs from "fs";
import os from "os";
import path from "path";
import { Pool } from "pg";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";
export type EnquiryStatus = "new" | "contacted" | "resolved";
export type CareerStatus = "new" | "shortlisted" | "reviewed";

export interface AppointmentRecord {
  id: string;
  createdAt: string;
  status: AppointmentStatus;
  patientName: string;
  phone: string;
  email: string;
  specialty: string;
  doctor: string;
  preferredDate: string;
  timeSlot: string;
  notes: string;
}

export interface EnquiryRecord {
  id: string;
  createdAt: string;
  status: EnquiryStatus;
  type: "contact" | "admission";
  name: string;
  phone: string;
  email: string;
  message: string;
}

export interface CareerRecord {
  id: string;
  createdAt: string;
  status: CareerStatus;
  name: string;
  phone: string;
  email: string;
  address: string;
  position: string;
  resumeFilename: string;
}

export interface SubmissionsStore {
  appointments: AppointmentRecord[];
  enquiries: EnquiryRecord[];
  careers: CareerRecord[];
}

/* -------------------------------------------------------------------------- */
/* PostgreSQL Connection (used automatically when DATABASE_URL is configured) */
/* -------------------------------------------------------------------------- */

const globalForPg = globalThis as unknown as {
  srtPool?: Pool;
  srtSchemaReady?: Promise<void>;
};

export type SubmissionCategory = "appointments" | "enquiries" | "careers";

export const VALID_STATUSES: Record<SubmissionCategory, readonly string[]> = {
  appointments: ["pending", "confirmed", "completed", "cancelled"],
  enquiries: ["new", "contacted", "resolved"],
  careers: ["new", "shortlisted", "reviewed"],
};

const CATEGORY_TABLES: Record<SubmissionCategory, string> = {
  appointments: "appointments",
  enquiries: "enquiries",
  careers: "careers",
};

function getPgConnectionString(): string | undefined {
  return (
    process.env.DATABASE_URL_POOLED ||
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.NEON_DATABASE_URL
  );
}

function getPool(): Pool | null {
  const url = getPgConnectionString();
  if (!url) return null;
  if (!globalForPg.srtPool) {
    const disableSsl =
      url.includes("localhost") ||
      url.includes("127.0.0.1") ||
      url.includes("sslmode=disable");
    globalForPg.srtPool = new Pool({
      connectionString: url,
      ssl: disableSsl ? false : { rejectUnauthorized: false },
      max: 5,
    });
  }
  return globalForPg.srtPool;
}

async function ensurePgSchema(pool: Pool): Promise<void> {
  if (!globalForPg.srtSchemaReady) {
    globalForPg.srtSchemaReady = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS appointments (
          id TEXT PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          status TEXT NOT NULL DEFAULT 'pending',
          patient_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL DEFAULT '',
          specialty TEXT NOT NULL,
          doctor TEXT NOT NULL DEFAULT '',
          preferred_date TEXT NOT NULL,
          time_slot TEXT NOT NULL,
          notes TEXT NOT NULL DEFAULT ''
        );
        CREATE TABLE IF NOT EXISTS enquiries (
          id TEXT PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          status TEXT NOT NULL DEFAULT 'new',
          type TEXT NOT NULL DEFAULT 'contact',
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL DEFAULT '',
          message TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS careers (
          id TEXT PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          status TEXT NOT NULL DEFAULT 'new',
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL,
          address TEXT NOT NULL,
          position TEXT NOT NULL,
          resume_filename TEXT NOT NULL
        );
        CREATE TABLE IF NOT EXISTS career_resumes (
          career_id TEXT PRIMARY KEY REFERENCES careers(id) ON DELETE CASCADE,
          filename TEXT NOT NULL,
          mime_type TEXT NOT NULL DEFAULT 'application/octet-stream',
          data BYTEA NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })();
  }
  return globalForPg.srtSchemaReady;
}

/* -------------------------------------------------------------------------- */
/* Local JSON Fallback (used when DATABASE_URL is not set)                    */
/* -------------------------------------------------------------------------- */

const globalForMem = globalThis as unknown as {
  srtMemStore?: SubmissionsStore;
};

function getWritableDataDir(): string {
  const localDir = path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    fs.accessSync(localDir, fs.constants.W_OK);
    return localDir;
  } catch {
    // Vercel / serverless read-only /var/task -> use /tmp
    const tmpDir = path.join(os.tmpdir(), "srt-data");
    try {
      if (!fs.existsSync(tmpDir)) {
        fs.mkdirSync(tmpDir, { recursive: true });
      }
      return tmpDir;
    } catch {
      return "";
    }
  }
}

function ensureLocalStore(): SubmissionsStore {
  const dir = getWritableDataDir();
  if (!dir) {
    if (!globalForMem.srtMemStore) {
      globalForMem.srtMemStore = { appointments: [], enquiries: [], careers: [] };
    }
    return globalForMem.srtMemStore;
  }

  const storePath = path.join(dir, "submissions.json");
  if (!fs.existsSync(storePath)) {
    const initial: SubmissionsStore = {
      appointments: [],
      enquiries: [],
      careers: [],
    };
    try {
      fs.writeFileSync(storePath, JSON.stringify(initial, null, 2), "utf8");
    } catch {
      // ignore write error
    }
    return initial;
  }
  try {
    const raw = fs.readFileSync(storePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<SubmissionsStore>;
    return {
      appointments: Array.isArray(parsed.appointments)
        ? parsed.appointments
        : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      careers: Array.isArray(parsed.careers) ? parsed.careers : [],
    };
  } catch {
    return { appointments: [], enquiries: [], careers: [] };
  }
}

function writeLocalStore(store: SubmissionsStore) {
  globalForMem.srtMemStore = store;
  const dir = getWritableDataDir();
  if (!dir) return;
  try {
    fs.writeFileSync(
      path.join(dir, "submissions.json"),
      JSON.stringify(store, null, 2),
      "utf8"
    );
  } catch (err) {
    console.warn("Local store write skipped:", err);
  }
}

/* -------------------------------------------------------------------------- */
/* Unified Async API                                                          */
/* -------------------------------------------------------------------------- */

export function getStorageMode(): "postgres" | "local-json" {
  return getPgConnectionString() ? "postgres" : "local-json";
}

export async function getAllSubmissions(): Promise<SubmissionsStore> {
  const pool = getPool();
  if (!pool) {
    return ensureLocalStore();
  }

  await ensurePgSchema(pool);
  const [aptRes, enqRes, carRes] = await Promise.all([
    pool.query(
      `SELECT id, created_at, status, patient_name, phone, email, specialty, doctor, preferred_date, time_slot, notes
       FROM appointments ORDER BY created_at DESC`
    ),
    pool.query(
      `SELECT id, created_at, status, type, name, phone, email, message
       FROM enquiries ORDER BY created_at DESC`
    ),
    pool.query(
      `SELECT id, created_at, status, name, phone, email, address, position, resume_filename
       FROM careers ORDER BY created_at DESC`
    ),
  ]);

  return {
    appointments: aptRes.rows.map((r) => ({
      id: r.id,
      createdAt: new Date(r.created_at).toISOString(),
      status: r.status as AppointmentStatus,
      patientName: r.patient_name,
      phone: r.phone,
      email: r.email,
      specialty: r.specialty,
      doctor: r.doctor,
      preferredDate: r.preferred_date,
      timeSlot: r.time_slot,
      notes: r.notes,
    })),
    enquiries: enqRes.rows.map((r) => ({
      id: r.id,
      createdAt: new Date(r.created_at).toISOString(),
      status: r.status as EnquiryStatus,
      type: r.type as "contact" | "admission",
      name: r.name,
      phone: r.phone,
      email: r.email,
      message: r.message,
    })),
    careers: carRes.rows.map((r) => ({
      id: r.id,
      createdAt: new Date(r.created_at).toISOString(),
      status: r.status as CareerStatus,
      name: r.name,
      phone: r.phone,
      email: r.email,
      address: r.address,
      position: r.position,
      resumeFilename: r.resume_filename,
    })),
  };
}

export async function addAppointment(
  data: Omit<AppointmentRecord, "createdAt" | "status">
): Promise<AppointmentRecord> {
  const createdAt = new Date().toISOString();
  const record: AppointmentRecord = {
    ...data,
    createdAt,
    status: "pending",
  };

  const pool = getPool();
  if (!pool) {
    const store = ensureLocalStore();
    store.appointments.unshift(record);
    writeLocalStore(store);
    return record;
  }

  await ensurePgSchema(pool);
  await pool.query(
    `INSERT INTO appointments (id, created_at, status, patient_name, phone, email, specialty, doctor, preferred_date, time_slot, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
    [
      record.id,
      record.createdAt,
      record.status,
      record.patientName,
      record.phone,
      record.email,
      record.specialty,
      record.doctor,
      record.preferredDate,
      record.timeSlot,
      record.notes,
    ]
  );
  return record;
}

export async function addEnquiry(
  data: Omit<EnquiryRecord, "id" | "createdAt" | "status">
): Promise<EnquiryRecord> {
  const record: EnquiryRecord = {
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "new",
    ...data,
  };

  const pool = getPool();
  if (!pool) {
    const store = ensureLocalStore();
    store.enquiries.unshift(record);
    writeLocalStore(store);
    return record;
  }

  await ensurePgSchema(pool);
  await pool.query(
    `INSERT INTO enquiries (id, created_at, status, type, name, phone, email, message)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      record.id,
      record.createdAt,
      record.status,
      record.type,
      record.name,
      record.phone,
      record.email,
      record.message,
    ]
  );
  return record;
}

export async function addCareerApplication(
  data: Omit<CareerRecord, "id" | "createdAt" | "status">
): Promise<CareerRecord> {
  const record: CareerRecord = {
    id: `CAR-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "new",
    ...data,
  };

  const pool = getPool();
  if (!pool) {
    const store = ensureLocalStore();
    store.careers.unshift(record);
    writeLocalStore(store);
    return record;
  }

  await ensurePgSchema(pool);
  await pool.query(
    `INSERT INTO careers (id, created_at, status, name, phone, email, address, position, resume_filename)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      record.id,
      record.createdAt,
      record.status,
      record.name,
      record.phone,
      record.email,
      record.address,
      record.position,
      record.resumeFilename,
    ]
  );
  return record;
}

export async function saveCareerResume(
  careerId: string,
  filename: string,
  mimeType: string,
  data: Buffer
): Promise<void> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema(pool);
    await pool.query(
      `INSERT INTO career_resumes (career_id, filename, mime_type, data)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (career_id) DO UPDATE
       SET filename = EXCLUDED.filename,
           mime_type = EXCLUDED.mime_type,
           data = EXCLUDED.data`,
      [careerId, filename, mimeType || "application/octet-stream", data]
    );
    return;
  }

  const baseDir = getWritableDataDir();
  if (!baseDir) return;
  const resumeDir = path.join(baseDir, "resumes");
  if (!fs.existsSync(resumeDir)) {
    fs.mkdirSync(resumeDir, { recursive: true });
  }
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  fs.writeFileSync(path.join(resumeDir, `${careerId}-${safeName}`), data);
}

export async function getCareerResume(
  careerId: string
): Promise<{ filename: string; mimeType: string; data: Buffer } | null> {
  const pool = getPool();
  if (pool) {
    await ensurePgSchema(pool);
    const res = await pool.query<{
      filename: string;
      mime_type: string;
      data: Buffer;
    }>(
      `SELECT filename, mime_type, data FROM career_resumes WHERE career_id = $1 LIMIT 1`,
      [careerId]
    );
    const row = res.rows[0];
    if (row) {
      return {
        filename: row.filename,
        mimeType: row.mime_type || "application/octet-stream",
        data: Buffer.isBuffer(row.data) ? row.data : Buffer.from(row.data),
      };
    }
  }
  return null;
}

export async function updateSubmissionStatus(
  category: SubmissionCategory,
  id: string,
  status: string
): Promise<boolean> {
  const allowedStatuses = VALID_STATUSES[category];
  if (!allowedStatuses || !allowedStatuses.includes(status)) {
    return false;
  }

  const pool = getPool();
  if (!pool) {
    const store = ensureLocalStore();
    if (category === "appointments") {
      const item = store.appointments.find((a) => a.id === id);
      if (!item) return false;
      item.status = status as AppointmentStatus;
    } else if (category === "enquiries") {
      const item = store.enquiries.find((e) => e.id === id);
      if (!item) return false;
      item.status = status as EnquiryStatus;
    } else {
      const item = store.careers.find((c) => c.id === id);
      if (!item) return false;
      item.status = status as CareerStatus;
    }
    writeLocalStore(store);
    return true;
  }

  const table = CATEGORY_TABLES[category];
  await ensurePgSchema(pool);
  const res = await pool.query(
    `UPDATE ${table} SET status = $1 WHERE id = $2`,
    [status, id]
  );
  return (res.rowCount ?? 0) > 0;
}

export async function deleteSubmission(
  category: SubmissionCategory,
  id: string
): Promise<boolean> {
  const table = CATEGORY_TABLES[category];
  if (!table) return false;

  const pool = getPool();
  if (!pool) {
    const store = ensureLocalStore();
    const before = store[category].length;
    if (category === "appointments") {
      store.appointments = store.appointments.filter((a) => a.id !== id);
    } else if (category === "enquiries") {
      store.enquiries = store.enquiries.filter((e) => e.id !== id);
    } else {
      store.careers = store.careers.filter((c) => c.id !== id);
    }
    if (store[category].length === before) return false;
    writeLocalStore(store);
    return true;
  }

  await ensurePgSchema(pool);
  const res = await pool.query(`DELETE FROM ${table} WHERE id = $1`, [id]);
  return (res.rowCount ?? 0) > 0;
}
