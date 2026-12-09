import { Metadata } from "next";
import { getBaseMetadata, portfolioPages } from "@/utils/seo";
import { CheeuBanner } from "@/features/portfolio/banners";
import { CheeuSections } from "@/features/portfolio/sections/cheeu/CheeuSections";

export const metadata: Metadata = getBaseMetadata(portfolioPages.cheeu);

export default function CheeuPage() {
    return (
        <div>
            <div className="max-w-[1080px] mx-auto m:px-4 pt-40 flex flex-col gap-12">
                <CheeuBanner />
            </div>
            <div className="w-full">
                <div className="max-w-[1080px] mx-auto m:px-4 pt-12 pb-20">
                    <CheeuSections />
                </div>
            </div>
        </div>
    );
}
