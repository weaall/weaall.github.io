import { roboto } from "@/utils/font";
import { RightIcon } from "@/components/ui/icons/EditorIcons";
import { CASES } from "@/features/portfolio/sections/medsec/content";

/** 카드 오른쪽 위 화살표. <a> 안에 <button>을 넣으면 잘못된 마크업이라 span 으로 둔다. */
function Arrow() {
    return (
        <span className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#222222] p-1.5" aria-hidden>
            <RightIcon color="#ffffff" />
        </span>
    );
}

type ProductCardProps = {
    href: string;
    tag: string;
    title: string;
    /** 카드 아래쪽 배경색(제품 브랜드 색) */
    color: string;
    /** 흐릿하게 깔리는 실제 화면 */
    backdrop: string;
    backdropOpacity?: number;
    veil: string;
    logo: string;
    logoW: string;
};

/** 제품 카드 — 위는 이름, 아래는 실제 화면 위에 로고를 올린 미리보기. */
function ProductCard({ href, tag, title, color, backdrop, backdropOpacity = 0.6, veil, logo, logoW }: ProductCardProps) {
    return (
        <a href={href} className="group flex h-[28rem] w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-[#e9e9e7] bg-white transition-shadow hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.12)]">
            <div className="flex flex-col gap-2 p-6">
                <span className="text-base">{tag}</span>
                <div className="flex w-full items-center justify-between gap-3">
                    <h3 className={`text-2xl font-bold ${roboto.className}`}>{title}</h3>
                    <Arrow />
                </div>
            </div>
            <div className="w-full flex-1 overflow-hidden pl-8 pt-6" style={{ background: color }}>
                <div className="relative h-full w-full origin-top-left overflow-hidden rounded-tl-xl border-2 border-[#ededeb] bg-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <img
                        className="absolute inset-0 h-full w-full scale-105 object-cover blur-[1px]"
                        style={{ opacity: backdropOpacity }}
                        src={backdrop}
                        alt=""
                    />
                    <div className={`absolute inset-0 ${veil}`} />
                    <img className="absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 object-contain" style={{ width: logoW }} src={logo} alt={title} />
                </div>
            </div>
        </a>
    );
}

/** 사이버보안 카드 오른쪽: 제품별 적용 현황을 막대로 보여준다. */
function MedSecPreview() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center gap-6 rounded-r-2xl bg-[#2f5aa8] px-10 m:h-auto m:w-full m:rounded-b-2xl m:rounded-r-none m:py-10">
            <div className="text-[13px] font-semibold tracking-wide text-white/70">IEC 62443-4-2 · 35개 항목 적용 현황</div>
            <div className="flex w-full max-w-[26rem] flex-col gap-5 transition-transform duration-300 group-hover:scale-105">
                {CASES.map((c) => (
                    <div key={c.href}>
                        <div className="mb-1.5 flex items-baseline justify-between text-white">
                            <span className="text-[15px] font-semibold">{c.title}</span>
                            <span className="text-lg font-bold">
                                {c.score}
                                <span className="text-sm font-medium text-white/60"> / 35</span>
                            </span>
                        </div>
                        <div className="flex gap-[2px]" aria-label={`35개 중 ${c.score}개 적용`}>
                            {Array.from({ length: 35 }, (_, k) => (
                                <span key={k} className="h-3 flex-1 rounded-[2px]" style={{ background: k < c.score ? "#ffffff" : "rgba(255,255,255,0.22)" }} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function PortfolioListBanner() {
    return (
        <div className="flex w-full flex-col">
            <div className="flex flex-col items-center text-center">
                <h2 className="break-keep text-[3.375rem] font-bold leading-[1.1] tracking-[-0.04em] text-[#191918] m:text-[2.25rem]">허가까지 간 제품들</h2>
                <p className="mt-4 max-w-[34rem] break-keep text-[1.125rem] leading-relaxed text-[#5f5e5b] m:text-base">
                    설문 웹부터 폐쇄망 VR까지. 아키텍처를 그리고, 보안 요건을 맞추고, 문서로 남긴 제품입니다.
                </p>
            </div>

            <div className="flex w-full gap-8 pt-12 m:pt-8">
                <a href="/portfolio/medsec" className="group flex h-[28rem] w-full cursor-pointer overflow-hidden rounded-xl border border-[#e9e9e7] bg-white transition-shadow hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.12)] m:h-auto m:flex-col">
                    <div className="flex w-1/3 p-6 m:w-full">
                        <div className="flex w-full flex-col gap-2">
                            <span className="text-base">의료기기 인허가 · GMP</span>
                            <h3 className="break-keep text-2xl font-semibold leading-snug">의료기기 사이버보안 시험성적서 &amp; 인프라 설계</h3>
                            <Arrow />
                            <div className="mt-auto flex w-full flex-col">
                                <strong className="text-base">임상시험 허가 · 품목 인허가 대응</strong>
                                <p className="text-base text-gray-500">자체 시험성적서와 TTA 공인 시험으로 사이버보안 요건에 대응합니다.</p>
                                <hr className="my-4" />
                                <strong className="text-base">디지털의료기기 GMP 별표 3·4 문서 작성</strong>
                                <hr className="my-4" />
                                <strong className="text-base">KS X IEC 62443-4-2 시험성적서 작성</strong>
                            </div>
                        </div>
                    </div>
                    <MedSecPreview />
                </a>
            </div>

            <div className="flex w-full gap-6 pt-6 m:flex-col">
                <ProductCard
                    href="/portfolio/provelite"
                    tag="심리지표 평가 프로그램"
                    title="PROVE Lite"
                    color="#416bac"
                    backdrop="/assets/portfolio/prove-lite/admin_layout.png"
                    veil="bg-white/35"
                    logo="/assets/portfolio/prove-lite/prove_l_logo.png"
                    logoW="82%"
                />
                <ProductCard
                    href="/portfolio/mindsnavi"
                    tag="정신건강 분석평가"
                    title="Minds. NAVI"
                    color="#1a8f7a"
                    backdrop="/assets/portfolio/minds-navi/dashboard.png"
                    veil="bg-white/30"
                    logo="/assets/portfolio/minds-navi/minds-navi-logo-horizontal.png"
                    logoW="100%"
                />
            </div>

            <div className="flex w-full gap-6 pt-6 m:flex-col">
                <ProductCard
                    href="/portfolio/mnai"
                    tag="클라우드형 AI 판정 SaMD · GitOps · WAF · IDS"
                    title="Minds. NAVI AI"
                    color="#1d6f8f"
                    backdrop="/assets/portfolio/mnai/dashboard/home.png"
                    veil="bg-white/40"
                    logo="/assets/portfolio/medsec/mindsnavi-logo.png"
                    logoW="86%"
                />
                <ProductCard
                    href="/portfolio/cheeu"
                    tag="폐쇄망 설치형 VR 훈련 SaMD · 변경 허가"
                    title="CHEEU. Forest N"
                    color="#2f7d46"
                    backdrop="/assets/portfolio/cheeu/architecture.png"
                    backdropOpacity={0.7}
                    veil="bg-white/40"
                    logo="/assets/portfolio/medsec/cheeu-logo.png"
                    logoW="70%"
                />
            </div>

            {/* 개인 프로젝트 — 회사 제품과 나눠 보인다 */}
            <div className="flex flex-col items-center pt-24 text-center m:pt-16">
                <h2 className="break-keep text-[2.625rem] font-bold leading-[1.15] tracking-[-0.035em] text-[#191918] m:text-[2rem]">개인 프로젝트</h2>
                <p className="mt-3 break-keep text-[1.125rem] text-[#5f5e5b] m:text-base">직접 기획하고 운영하는 서비스입니다.</p>
            </div>
            <div className="flex w-full gap-6 pt-10 m:flex-col m:pt-8">
                <ProductCard
                    href="/portfolio/qugo"
                    tag="직무스트레스 평가 온라인 문진"
                    title="QUGO"
                    color="#2c3853"
                    backdrop="/assets/portfolio/qugo/dash-home-1440.webp"
                    veil="bg-white/40"
                    logo="/assets/qugo-logo.png"
                    logoW="40%"
                />
            </div>
        </div>
    );
}
