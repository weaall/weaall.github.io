import { Metadata } from "next";
import { getBaseMetadata, portfolioPages } from "@/utils/seo";
import { QugoBanner } from "@/features/portfolio/banners";
import { QugoSections } from "@/features/portfolio/sections/qugo/QugoSections";

export const metadata: Metadata = getBaseMetadata(portfolioPages.qugo);

export default function QugoPage() {
    return (
        <div>
            <div className="max-w-[1080px] mx-auto m:px-4 pt-40 flex flex-col gap-12">
                <QugoBanner />
            </div>
            <div className="w-full">
                <div className="max-w-[1080px] mx-auto m:px-4 pt-24 pb-20">
                    <QugoSections />
                </div>
            </div>
        </div>
    );
}
