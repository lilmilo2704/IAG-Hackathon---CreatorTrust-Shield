import { redirect } from "next/navigation";

// Legacy route — monitoring is now Step 3 of the unified demo at "/".
export default function MonitoringRedirect() {
  redirect("/");
}
