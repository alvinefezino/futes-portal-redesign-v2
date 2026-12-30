import { redirect } from "next/navigation";

// The login now sits on the admissions portal page.
export default function AdmissionsLogin() {
  redirect("/portal/admissions");
}
