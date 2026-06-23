import { redirect } from "next/navigation";

// Legacy route — the workflow now lives on the unified demo at "/".
export default function DashboardRedirect() {
  redirect("/");
}
