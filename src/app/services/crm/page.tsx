import { permanentRedirect } from "next/navigation";

/** Legacy URL — canonical page is /services/crm-development. */
export default function ServicesCrmRedirectPage() {
  permanentRedirect("/services/crm-development");
}
