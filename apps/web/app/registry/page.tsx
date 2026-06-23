import { redirect } from "next/navigation";

// Legacy route — registration is now Step 1 of the unified demo at "/".
export default function RegistryRedirect() {
  redirect("/");
}
