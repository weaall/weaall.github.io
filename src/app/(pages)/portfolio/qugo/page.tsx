import { Metadata } from "next";
import { getBaseMetadata } from "@/utils/seo";
import { QugoBanner } from "@/features/portfolio/banners";
import { QugoSections } from "@/features/portfolio/sections/qugo/QugoSections";

export const metadata: Metadata = getBaseMetadata({
    title: "QUGO",
    description: "직무스트레스 평가 온라인 문진 플랫폼 QUGO. 모바일 문진 응답 · 결과지, 기업 대시보드 · 종합 리포트, 필드 암호화 · 가명 처리 · WAF 를 갖춘 1인 개발 프로젝트.",
    path: "/portfolio/qugo",
});

export default function QugoPage() {
    return (
        <div>
            <div className="max-w-[1252px] mx-auto px-6 m:px-4 pt-36 m:pt-28 flex flex-col gap-12">
                <QugoBanner />
            </div>
            <div className="w-full">
                <div className="max-w-[1252px] mx-auto px-6 m:px-4 pt-24 pb-32 m:pt-16 m:pb-20">
                    <QugoSections />
                </div>
            </div>
        </div>
    );
}
