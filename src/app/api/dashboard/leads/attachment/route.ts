import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/dashboard/auth";
import { getLead } from "@/lib/dashboard/store";
import { readUpload } from "@/lib/dashboard/uploads";

/** Staff-only download of a visitor's attached document. Never publicly reachable. */
export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  if (user.role === "HR") {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const leadId = searchParams.get("leadId") || "";
  const attachmentId = searchParams.get("attachmentId") || "";

  const lead = await getLead(leadId);
  const attachment = lead?.attachments?.find((item) => item.id === attachmentId);
  if (!lead || !attachment) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const bytes = await readUpload(lead.id, attachment);
  if (!bytes) {
    return NextResponse.json({ ok: false, error: "File missing" }, { status: 404 });
  }

  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": attachment.mime,
      "Content-Length": String(bytes.length),
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(attachment.name)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
