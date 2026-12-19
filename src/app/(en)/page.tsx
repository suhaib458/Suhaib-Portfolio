import PortfolioHome from "@/components/PortfolioHome";
import { pageMetadata, pageSchema } from "@/data/seo";
import { StructuredData } from "@/components/StructuredData";
export const metadata = pageMetadata("en");
export default function Page() { return <><StructuredData data={pageSchema("en")} /><PortfolioHome /></>; }
