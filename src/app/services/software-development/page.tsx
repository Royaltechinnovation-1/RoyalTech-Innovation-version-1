import { permanentRedirect } from "next/navigation";

/** Legacy URL — canonical page is /services/custom-software-development. */
export default function SoftwareDevelopmentRedirectPage() {
  permanentRedirect("/services/custom-software-development");
}
