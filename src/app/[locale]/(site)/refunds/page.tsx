import { LegalPage } from "@/components/LegalPage";
import { pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("refunds", "/refunds");
}

export default function RefundsPage() {
  return <LegalPage doc="refunds" page="refunds" />;
}
