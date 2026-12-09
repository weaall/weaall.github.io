import { MindsNaviBanner } from "@/features/portfolio/banners";
import { Metadata } from "next";
import { getBaseMetadata, portfolioPages } from "@/utils/seo";
import { MindsNaviSections } from "@/features/portfolio/sections/mindsnavi/MindsNaviSections";

export const metadata: Metadata = getBaseMetadata(portfolioPages.mindsnavi);

export default function MindsnaviPage() {
  return (
    <div>
      <div className="max-w-[1080px] mx-auto m:px-4 pt-40 flex flex-col gap-12">
        <MindsNaviBanner />
      </div>
      <div className="w-full">
        <div className="max-w-[1080px] mx-auto m:px-4 pt-12 pb-20">
          <MindsNaviSections />
        </div>
      </div>
    </div>
  );
}
