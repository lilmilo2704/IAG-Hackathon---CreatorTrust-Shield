import { redirect } from "next/navigation";

// Legacy route — analysis is now the Review step of the unified demo at "/".
export default function AnalysisRedirect() {
  redirect("/");
}
