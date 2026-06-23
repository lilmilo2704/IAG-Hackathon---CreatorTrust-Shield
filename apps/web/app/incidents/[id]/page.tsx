import { redirect } from "next/navigation";

// Legacy route — incident reporting is now the Report step of the unified demo at "/".
export default function IncidentsRedirect() {
  redirect("/");
}
