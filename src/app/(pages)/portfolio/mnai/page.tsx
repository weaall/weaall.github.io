import { Metadata } from "next";
import { getBaseMetadata, portfolioPages } from "@/utils/seo";
import { MnaiBanner } from "@/features/portfolio/banners";
import { MnaiSections } from "@/features/portfolio/sections/mnai/MnaiSections";

export const metadata: Metadata = getBaseMetadata(portfolioPages.mnai);

export default function MnaiPage() {
    return (
        <div>
            <div className="max-w-[1080px] mx-auto m:px-4 pt-40 flex flex-col gap-12">
                <MnaiBanner />
            </div>
            <div className="w-full">
                <div className="max-w-[1080px] mx-auto m:px-4 pt-12 pb-20">
                    <MnaiSections />
                </div>
            </div>
        </div>
    );
}
