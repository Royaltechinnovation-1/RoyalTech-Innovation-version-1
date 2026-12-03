export type LeadInput = {
  name: string;
  email: string;
  phone: string;
  message: string;
  service?: string;
  source: string;
};

/** Largest document accepted by the server; checked here first for instant feedback. */
export const MAX_LEAD_FILE_BYTES = 5 * 1024 * 1024;

/**
 * Sends a lead to /api/leads. Pass a file to attach a document (sent as multipart/form-data
 * with the field name "document"); without a file the request is plain JSON.
 */
export async function submitLead(input: LeadInput, file?: File | null) {
  let response: Response;

  if (file && file.size > 0) {
    const form = new FormData();
    form.append("name", input.name);
    form.append("email", input.email);
    form.append("phone", input.phone);
    form.append("message", input.message);
    form.append("service", input.service ?? "");
    form.append("source", input.source);
    form.append("document", file, file.name);
    response = await fetch("/api/leads", { method: "POST", body: form });
  } else {
    response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  }

  const data = (await response.json().catch(() => null)) as {
    ok?: boolean;
    error?: string;
  } | null;

  if (!response.ok || !data?.ok) {
    throw new Error(data?.error || "Something went wrong. Please try again.");
  }
}
