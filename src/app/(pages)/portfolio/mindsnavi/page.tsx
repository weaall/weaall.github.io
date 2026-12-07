import { MindsNaviBanner } from "@/features/portfolio/banners";
import { Metadata } from "next";
import { getBaseMetadata } from "@/utils/seo";
import { MindsNaviSections } from "@/features/portfolio/sections/mindsnavi/MindsNaviSections";

export const metadata: Metadata = getBaseMetadata({
  title: "Minds. NAVI",
  description: "심리평가와 타액 호르몬 분석으로 스트레스 지수를 파악하는 우울증 진단 보조 의료기기, Minds. NAVI.",
  path: "/portfolio/mindsnavi",
});

export default function MindsnaviPage() {
  return (
    <div>
      <div className="max-w-[1080px] mx-auto px-6 m:px-4 pt-36 m:pt-28 flex flex-col gap-12">
        <MindsNaviBanner />
      </div>
      <div className="w-full">
        <div className="max-w-[1080px] mx-auto px-6 m:px-4 pt-24 pb-32 m:pt-16 m:pb-20">
          <MindsNaviSections />
        </div>
      </div>
    </div>
  );
}
