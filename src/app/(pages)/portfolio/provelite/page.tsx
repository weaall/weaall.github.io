import { ProveLiteBanner } from "@/features/portfolio/banners";
import { ProveLiteSections } from "@/features/portfolio/sections/provelite/ProveLiteSections";
import { Metadata } from "next";
import { getBaseMetadata, portfolioPages } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata(portfolioPages.provelite)

export default function ProveLitePage() {
  return (
    <div>
      <div className="max-w-[1080px] mx-auto m:px-4 pt-40 flex flex-col gap-12">
        <ProveLiteBanner />
      </div>
      <div className="w-full">
        <div className="max-w-[1080px] mx-auto m:px-4 pt-12 pb-20">
          <ProveLiteSections />
        </div>
      </div>
    </div>
  );
}