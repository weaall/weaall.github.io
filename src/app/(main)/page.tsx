import MainBanner from "@/components/banner/MainBanner";
import { PortfolioListBanner } from "@/features/portfolio/components";
import { CASES } from "@/features/portfolio/sections/medsec/content";

/** 노션 홈의 숫자 띠 자리 — 허가 이력 */
const STATS = CASES.map((c) => ({ v: c.status, l: c.title }));

export default function Home() {
    return (
        <div>
            <div className="mx-auto max-w-[1184px] px-6 pb-24 pt-36 m:px-4 m:pb-16 m:pt-28">
                <MainBanner />
            </div>

            <div id="portfolio" className="w-full scroll-mt-16 bg-[#f6f5f4]">
                <div className="mx-auto max-w-[1080px] px-6 pb-24 pt-20 m:px-4 m:pt-14">
                    <PortfolioListBanner />
                </div>
            </div>

            <div className="mx-auto max-w-[1080px] px-6 py-20 m:px-4 m:py-14">
                <ul className="grid grid-cols-3 divide-x divide-[#e9e9e7] m:grid-cols-1 m:divide-x-0 m:divide-y">
                    {STATS.map((s) => (
                        <li key={s.l} className="flex flex-col items-center gap-1 px-6 py-4 text-center">
                            <span className="break-keep text-[1.375rem] font-bold text-[#191918]">{s.v}</span>
                            <span className="text-[14px] text-gray-500">{s.l}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* 마지막 CTA — 노션 홈의 "지금 시작하세요" 자리 */}
            <div className="mx-auto flex max-w-[1080px] flex-col items-center px-6 pb-32 pt-8 text-center m:px-4 m:pb-20">
                <h2 className="break-keep text-[2.625rem] font-bold tracking-[-0.04em] text-[#191918] m:text-[2rem]">보안은 설계에서 시작됩니다.</h2>
                <div className="mt-6 flex gap-3 text-[15px] font-medium">
                    <a href="/portfolio/medsec" className="rounded-lg bg-[#0075de] px-5 py-2.5 text-white transition-colors hover:bg-[#005bab]">
                        사이버보안 포트폴리오
                    </a>
                    <a href="/me" className="rounded-lg bg-[#e6f1fc] px-5 py-2.5 text-[#0075de] transition-colors hover:bg-[#d4e6fa]">
                        소개 보기
                    </a>
                </div>
            </div>
        </div>
    );
}
