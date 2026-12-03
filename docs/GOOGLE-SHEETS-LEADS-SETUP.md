# Website forms → Google Sheet + Drive + email (Apps Script)

Every website form posts to `/api/leads`. That route:

1. saves the lead in the dashboard (`/dashboard`), including any uploaded document, and
2. forwards the lead as **JSON** to `LEADS_WEBHOOK_URL` (your Apps Script Web App URL).

The Apps Script then:

- appends a row to your Google Sheet,
- saves an attached document to Google Drive and puts the link in the **Document** column, and
- emails the full details (with an Open document button) to the team.

## 1. Create the Google Sheet

1. Create a blank sheet named **RoyalTech Leads**.
2. You do **not** need to type headers yourself — the script creates a **Leads** tab with:

| A | B | C | D | E | F | G | H | I |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| submittedAt | name | email | phone | service | message | source | leadId | Document |

## 2. Install the Apps Script

1. In the sheet: **Extensions → Apps Script**.
2. Delete any sample code.
3. Paste the whole file `scripts/google-sheets-apps-script.gs` from this repo. Save.
4. **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, authorise Google (Drive + sending email), copy the **Web app URL** (ends in `/exec`).

If you change the script later: **Deploy → Manage deployments → Edit → New version** (keep the same `/exec` URL).

## 3. Point the website at the script

Set in Hostinger (and locally in `.env.local`):

| Variable | Value |
| --- | --- |
| `LEADS_WEBHOOK_URL` | Your Apps Script `/exec` URL |
| `LEADS_WEBHOOK_SECRET` | Optional; ignored by this script unless you add a check |

Restart the Node app after changing env vars.

You can remove `LEADS_WEBHOOK_JWT_SECRET` — it is no longer used.

## 4. What happens when a visitor submits

| Step | Result |
| --- | --- |
| Dashboard | Lead saved; file under `DATA_DIR/uploads/` if attached |
| Drive | File in folder **RoyalTech Lead Documents** (created automatically) |
| Sheet | New row; **Document** column has the Drive link (or empty / "Upload failed…") |
| Email | Sent to `info@`, `sales@`, and `fullstack.dev@` on `royaltechinnovation.co.in` |

Allowed uploads: PDF, DOC, DOCX, PNG, JPG — max 5 MB.

## 5. Test

After deploy/restart:

1. Submit the enquiry popup with a small PDF.
2. Check the Sheet row and Document link.
3. Check Drive folder **RoyalTech Lead Documents**.
4. Check the three inboxes for the HTML email.

## Notes

- The site waits up to 20 seconds for Apps Script. If it fails, the lead is still in the dashboard.
- Drive files are private to the Google account that owns the script. Share the folder if staff need access.
- n8n is not used. Deactivate any old n8n workflow so it does not confuse testing.
