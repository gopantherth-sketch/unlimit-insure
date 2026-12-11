import { NotFoundBody } from "@/components/layout/NotFoundBody";

// notFound() inside (site) already has the (site) layout around it, so no SiteLayout here (UNL#73).
export default function SiteNotFound() {
  return <NotFoundBody />;
}
