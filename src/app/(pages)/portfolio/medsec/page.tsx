import { Metadata } from "next";
import { getBaseMetadata, portfolioPages } from "@/utils/seo";
import { MedSecBanner } from "@/features/portfolio/banners/MedSecBanner";
import { MedSecSections } from "@/features/portfolio/sections/medsec/MedSecSections";

export const metadata: Metadata = getBaseMetadata(portfolioPages.medsec);

export default function MedSecPortfolioPage() {
    return (
        <div className="mx-auto max-w-[1080px] px-6 pt-40 pb-24 m:px-4 m:pt-28">
            <MedSecBanner />
            <MedSecSections />
        </div>
    );
}
