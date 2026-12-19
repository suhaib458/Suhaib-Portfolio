import PortfolioHome from "@/components/PortfolioHome";
import { pageMetadata, pageSchema } from "@/data/seo";
import { StructuredData } from "@/components/StructuredData";
export const metadata = pageMetadata("ar");
export default function Page() { return <><StructuredData data={pageSchema("ar")} /><PortfolioHome /></>; }
