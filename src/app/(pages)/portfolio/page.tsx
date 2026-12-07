import { Metadata } from "next";
import { PortfolioListBanner } from "@/features/portfolio/components";
import MainBanner from "@/components/banner/MainBanner";
import { getBaseMetadata } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata({
    title: "포트폴리오",
    description: "WeHub가 만든 프로젝트 포트폴리오.",
    path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div>
                <div className="max-w-[1080px] mx-auto px-6 m:px-4 pt-40 pb-20 m:pt-28 flex flex-col gap-12">
                    <MainBanner />
                </div>
                <div id="portfolio" className="w-full scroll-mt-16 bg-[#f6f5f4]">
                    <div className="max-w-[1080px] mx-auto px-6 m:px-4 pt-16 pb-24">
                    <PortfolioListBanner />
                    </div>
                </div>
            </div>
  );
}