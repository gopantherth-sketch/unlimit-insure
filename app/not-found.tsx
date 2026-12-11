import SiteLayout from "@/app/(site)/layout";
import { NotFoundBody } from "@/components/layout/NotFoundBody";

// Top-level misses (/nope) have no (site) layout yet, so this one adds it.
export default function NotFound() {
  return (
    <SiteLayout>
      <NotFoundBody />
    </SiteLayout>
  );
}
