import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import type { LeadAttachment } from "./types";

/** Largest document a visitor can attach (also enforced in the browser). */
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

type AllowedType = {
  mime: string;
  /** Checks the file's first bytes so a renamed file of another type is rejected. */
  signature: (head: Buffer) => boolean;
};

const ALLOWED: Record<string, AllowedType> = {
  pdf: {
    mime: "application/pdf",
    signature: (h) => h.subarray(0, 4).toString("ascii") === "%PDF",
  },
  doc: {
    mime: "application/msword",
    signature: (h) =>
      h.subarray(0, 8).equals(
        Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]),
      ),
  },
  docx: {
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    // DOCX is a ZIP container ("PK").
    signature: (h) => h[0] === 0x50 && h[1] === 0x4b,
  },
  png: {
    mime: "image/png",
    signature: (h) =>
      h.subarray(0, 8).equals(
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      ),
  },
  jpg: {
    mime: "image/jpeg",
    signature: (h) => h[0] === 0xff && h[1] === 0xd8,
  },
  jpeg: {
    mime: "image/jpeg",
    signature: (h) => h[0] === 0xff && h[1] === 0xd8,
  },
};

export const UPLOAD_ACCEPT = ".pdf,.doc,.docx,.png,.jpg,.jpeg";

function dataDir() {
  return process.env.DATA_DIR || path.join(process.cwd(), "data");
}

function uploadsRoot() {
  return path.join(dataDir(), "uploads");
}

function safeOriginalName(name: string) {
  const base = path.basename(name || "document").replace(/[^\w.\- ()]+/g, "_");
  return base.slice(0, 120) || "document";
}

export type UploadCheck =
  | { ok: true; ext: string; mime: string }
  | { ok: false; error: string };

/** Validates size, extension and file signature before anything is written to disk. */
export async function checkUpload(file: File): Promise<UploadCheck> {
  if (file.size <= 0) return { ok: false, error: "The attached file is empty." };
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, error: "Attachments must be 5MB or smaller." };
  }
  const ext = path.extname(file.name).slice(1).toLowerCase();
  const allowed = ALLOWED[ext];
  if (!allowed) {
    return {
      ok: false,
      error: "Please attach a PDF, DOC, DOCX, PNG or JPG file.",
    };
  }
  const head = Buffer.from(await file.slice(0, 8).arrayBuffer());
  if (!allowed.signature(head)) {
    return {
      ok: false,
      error: "The file does not look like a valid " + ext.toUpperCase() + " file.",
    };
  }
  return { ok: true, ext, mime: allowed.mime };
}

/** Saves a validated upload under data/uploads/<leadId>/ with a random stored name. */
export async function saveUpload(
  leadId: string,
  file: File,
  check: { ext: string; mime: string },
): Promise<LeadAttachment> {
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(leadId)) throw new Error("Invalid lead id.");
  const storedAs = `${randomUUID()}.${check.ext}`;
  const dir = path.join(uploadsRoot(), leadId);
  await fs.mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(dir, storedAs), bytes);
  return {
    id: randomUUID(),
    name: safeOriginalName(file.name),
    size: bytes.length,
    mime: check.mime,
    storedAs,
  };
}

/** Reads a stored attachment. Paths are rebuilt from validated ids only (no traversal). */
export async function readUpload(leadId: string, attachment: LeadAttachment) {
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(leadId)) return null;
  if (!/^[a-f0-9-]{36}\.(pdf|docx?|png|jpe?g)$/.test(attachment.storedAs)) {
    return null;
  }
  try {
    const bytes = await fs.readFile(
      path.join(uploadsRoot(), leadId, attachment.storedAs),
    );
    return bytes;
  } catch {
    return null;
  }
}

/** Best-effort cleanup when the lead itself could not be saved. */
export async function removeUploads(leadId: string) {
  if (!/^[a-zA-Z0-9-]{8,64}$/.test(leadId)) return;
  await fs.rm(path.join(uploadsRoot(), leadId), { recursive: true, force: true });
}
