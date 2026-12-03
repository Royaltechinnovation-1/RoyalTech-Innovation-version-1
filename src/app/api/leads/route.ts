import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { createLead } from "@/lib/dashboard/store";
import {
  checkUpload,
  removeUploads,
  saveUpload,
} from "@/lib/dashboard/uploads";
import type { LeadAttachment } from "@/lib/dashboard/types";

type LeadPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  source?: string;
};

/**
 * Accepts either JSON (all text forms) or multipart/form-data (forms with an optional
 * document, field name "document"). Documents are validated before anything is saved.
 *
 * Optional LEADS_WEBHOOK_URL should be a Google Apps Script Web App URL. The site always
 * posts JSON. If a file is attached, it is included as document.base64 for Drive + Sheet + email.
 */
export async function POST(request: Request) {
  let body: LeadPayload;
  let file: File | null = null;

  try {
    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      body = {
        name: String(form.get("name") ?? ""),
        email: String(form.get("email") ?? ""),
        phone: String(form.get("phone") ?? ""),
        service: String(form.get("service") ?? ""),
        message: String(form.get("message") ?? ""),
        source: String(form.get("source") ?? ""),
      };
      const doc = form.get("document");
      if (doc instanceof File && doc.size > 0) file = doc;
    } else {
      body = (await request.json()) as LeadPayload;
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const message = String(body.message || "").trim();
  const service = String(body.service || "").trim();
  const source = String(body.source || "website").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields." },
      { status: 400 },
    );
  }

  // Validate the document first so a rejected file never leaves a half-saved lead.
  let check: Awaited<ReturnType<typeof checkUpload>> | null = null;
  if (file) {
    check = await checkUpload(file);
    if (!check.ok) {
      return NextResponse.json(
        { ok: false, error: check.error },
        { status: 400 },
      );
    }
  }

  const leadId = randomUUID();
  let attachments: LeadAttachment[] = [];
  try {
    if (file && check && check.ok) {
      attachments = [await saveUpload(leadId, file, check)];
    }
    await createLead({
      id: leadId,
      name,
      email,
      phone,
      service,
      message,
      source,
      attachments,
    });
  } catch (err) {
    console.error("[/api/leads] Failed to save lead:", err);
    await removeUploads(leadId).catch(() => undefined);
    return NextResponse.json(
      { ok: false, error: "Could not save your message. Please try again." },
      { status: 500 },
    );
  }

  // Optional Google Apps Script sync. The lead is already saved, so a slow or failing
  // webhook never blocks the visitor's submission.
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  if (webhookUrl) {
    const webhookSecret = process.env.LEADS_WEBHOOK_SECRET;
    const submittedAt = new Date().toISOString();

    try {
      const document =
        file && check && check.ok
          ? {
              name: attachments[0].name,
              mime: attachments[0].mime,
              size: attachments[0].size,
              base64: Buffer.from(await file.arrayBuffer()).toString("base64"),
            }
          : null;

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookSecret) {
        headers["X-Webhook-Secret"] = webhookSecret;
      }

      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          leadId,
          name,
          email,
          phone,
          service,
          message,
          source,
          submittedAt,
          document,
        }),
        redirect: "follow",
        // Apps Script + Drive upload can take longer than a plain JSON webhook.
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) {
        console.error(`[/api/leads] Webhook responded ${res.status} for lead ${leadId}`);
      }
    } catch (err) {
      console.error(`[/api/leads] Webhook failed for lead ${leadId}:`, err);
    }
  }

  return NextResponse.json({ ok: true, id: leadId });
}
