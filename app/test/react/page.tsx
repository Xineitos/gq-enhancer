import { redirect } from "next/navigation";

// Retired: the old fixed master test sent its correct answers to the browser as page props.
// Master tests now come from the question pools (see the Tests page). components/master-test.tsx
// and lib/tests/actions.ts stay because results history still reads the old rows.
export default function RetiredMasterTestPage() {
  redirect("/test");
}
