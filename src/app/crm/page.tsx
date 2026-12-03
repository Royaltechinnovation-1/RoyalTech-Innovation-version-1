import { permanentRedirect } from "next/navigation";

/** Legacy URL — canonical page is /services/crm-development. */
export default function CrmRedirectPage() {
  permanentRedirect("/services/crm-development");
}
