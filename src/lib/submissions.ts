import fs from "fs";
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

function getPool(): Pool | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!globalForPg.srtPool) {
    globalForPg.srtPool = new Pool({
      connectionString: url,
      ssl: url.includes("localhost") ? false : { rejectUnauthorized: false },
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
      `);
    })();
  }
  return globalForPg.srtSchemaReady;
}

/* -------------------------------------------------------------------------- */
/* Local JSON Fallback (used in local dev when DATABASE_URL is not set)       */
/* -------------------------------------------------------------------------- */

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "submissions.json");

function ensureLocalStore(): SubmissionsStore {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    const initial: SubmissionsStore = {
      appointments: [],
      enquiries: [],
      careers: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, "utf8");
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
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

/* -------------------------------------------------------------------------- */
/* Unified Async API                                                          */
/* -------------------------------------------------------------------------- */

export function getStorageMode(): "postgres" | "local-json" {
  return process.env.DATABASE_URL ? "postgres" : "local-json";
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

export async function updateSubmissionStatus(
  category: "appointments" | "enquiries" | "careers",
  id: string,
  status: string
): Promise<boolean> {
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

  await ensurePgSchema(pool);
  const res = await pool.query(
    `UPDATE ${category} SET status = $1 WHERE id = $2`,
    [status, id]
  );
  return (res.rowCount ?? 0) > 0;
}

export async function deleteSubmission(
  category: "appointments" | "enquiries" | "careers",
  id: string
): Promise<boolean> {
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
  const res = await pool.query(`DELETE FROM ${category} WHERE id = $1`, [id]);
  return (res.rowCount ?? 0) > 0;
}
