import { ProveLiteBanner } from "@/features/portfolio/banners";
import { ProveLiteSections } from "@/features/portfolio/sections/provelite/ProveLiteSections";
import { Metadata } from "next";
import { getBaseMetadata } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata({
  title: "PROVE Lite",
  description: "자가 설문 평가로 우울증상과 스트레스 상태를 알아보는 정신건강 분석평가 프로그램, PROVE Lite.",
  path: "/portfolio/provelite",
})

export default function ProveLitePage() {
  return (
    <div>
      <div className="max-w-[1080px] mx-auto px-6 m:px-4 pt-36 m:pt-28 flex flex-col gap-12">
        <ProveLiteBanner />
      </div>
      <div className="w-full">
        <div className="max-w-[1080px] mx-auto px-6 m:px-4 pt-24 pb-32 m:pt-16 m:pb-20">
          <ProveLiteSections />
        </div>
      </div>
    </div>
  );
}