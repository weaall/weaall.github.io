import { Metadata } from "next";
import { PortfolioListBanner } from "@/features/portfolio/components";
import MainBanner from "@/components/banner/MainBanner";
import { getBaseMetadata } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata({
    title: "포트폴리오",
    description: "Minds. NAVI AI부터 QUGO까지, 프로젝트마다 맡았던 인프라 · 백엔드 · 보안 작업과 그 결과를 정리해 두었어요.",
    image: "/assets/og/portfolio.png",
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