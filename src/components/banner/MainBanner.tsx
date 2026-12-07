"use client";

/**
 * 메인 히어로 — 노션 홈 구조를 따른다.
 * 한 줄 큰 제목(바뀌는 알약 단어) → 설명 → 버튼 2개 → 앱 화면 프레임(캐릭터가 걸터앉음) → 제품 로고 띠.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const PRODUCT_LOGOS = [
    { src: "/assets/portfolio/prove-lite/prove_l_logo.png", alt: "PROVE Lite", h: "h-7" },
    { src: "/assets/portfolio/minds-navi/minds-navi-logo-horizontal.png", alt: "Minds. NAVI", h: "h-7" },
    { src: "/assets/portfolio/medsec/mindsnavi-logo.png", alt: "Minds. NAVI AI", h: "h-6" },
    { src: "/assets/portfolio/medsec/varabom-logo.png", alt: "VARABOM", h: "h-6" },
    { src: "/assets/portfolio/medsec/cheeu-logo.png", alt: "CHEEU. Forest N", h: "h-8" },
];

/** 알약 안에서 돌아가는 단어 — "○○부터 인허가까지" */
const WORDS = [
    { w: "설계", c: "#0075de", bg: "#e6f1fc" },
    { w: "인프라", c: "#1a8f7a", bg: "#e3f4f0" },
    { w: "보안", c: "#c2410c", bg: "#fdeee6" },
    { w: "시험", c: "#6d4bc4", bg: "#efe9fb" },
];

function RotatingPill() {
    const [i, setI] = useState(0);
    const [width, setWidth] = useState<number>();
    const measure = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2400);
        return () => clearInterval(t);
    }, []);

    // 단어 길이에 맞춰 알약 너비를 부드럽게 바꾼다.
    useLayoutEffect(() => {
        if (measure.current) setWidth(measure.current.offsetWidth);
    }, [i]);

    const cur = WORDS[i];
    return (
        <span
            className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-out"
            style={{ width, backgroundColor: cur.bg, height: "1.12em" }}
        >
            {/* 너비 측정용 — 보이지 않음 */}
            <span ref={measure} className="invisible absolute flex items-center gap-[0.2em] whitespace-nowrap px-[0.4em] text-[0.8em]" aria-hidden>
                <span className="inline-block h-[0.26em] w-[0.26em]" />
                {cur.w}
            </span>
            <span key={cur.w} className="flex animate-[pillIn_0.5s_ease-out] items-center gap-[0.2em] whitespace-nowrap px-[0.4em] text-[0.8em] tracking-[-0.03em]" style={{ color: cur.c }}>
                <span className="inline-block h-[0.26em] w-[0.26em] rounded-full" style={{ backgroundColor: cur.c }} />
                {cur.w}
            </span>
        </span>
    );
}

export default function MainBanner() {
    return (
        <section className="flex w-full flex-col items-center text-center">
            <p className="text-[15px] font-medium text-[#5f5e5b] m:text-[13px]">의료기기 SaMD 엔지니어 · weaall</p>
            <h1 className="mt-4 flex items-center justify-center gap-[0.14em] whitespace-nowrap text-[6rem] font-semibold leading-[1.1] tracking-[-0.048em] text-[#191918] m:mt-3 m:text-[2.15rem]">
                <span className="sr-only">설계 · 인프라 · 보안 · 시험</span>
                <span aria-hidden className="flex">
                    <RotatingPill />
                </span>
                <span>부터 인허가까지</span>
            </h1>
            <p className="mt-6 max-w-[38rem] break-keep text-[1.25rem] leading-relaxed text-[#5f5e5b] m:mt-4 m:px-2 m:text-[1rem]">
                클라우드 인프라, 보안 아키텍처, 사이버보안 시험성적서까지. 허가를 받은 의료기기 소프트웨어를 만들어 온 기록입니다.
            </p>
            <div className="mt-8 flex gap-3 text-base font-medium m:mt-6 m:text-[15px]">
                <a href="#portfolio" className="flex h-12 items-center rounded-lg bg-[#0075de] px-5 text-white transition-colors hover:bg-[#005bab] m:h-11">
                    포트폴리오 보기
                </a>
                <a href="/post" className="flex h-12 items-center rounded-lg bg-[#e6f3fe] px-5 text-[#005bab] transition-colors hover:bg-[#d4e6fa] m:h-11">
                    기술 글 보기
                </a>
            </div>

            {/* 앱 화면 프레임 — 노션 홈처럼 캐릭터가 프레임 가장자리에 걸쳐 있다 */}
            <div className="relative mt-16 w-full m:mt-10">
                <img className="absolute -left-6 top-24 z-10 h-20 w-20 -rotate-6 m:hidden" src="/assets/main-banner/happy1.svg" alt="" aria-hidden />
                <img className="absolute -right-5 -top-9 z-10 h-[4.5rem] w-[4.5rem] rotate-6 m:-top-6 m:right-2 m:h-12 m:w-12" src="/assets/main-banner/happy2.svg" alt="" aria-hidden />
                <img className="absolute -right-7 bottom-24 z-10 h-16 w-16 rotate-3 m:hidden" src="/assets/main-banner/happy3.svg" alt="" aria-hidden />

                <div className="relative overflow-hidden rounded-xl border border-[#e9e9e7] bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.18)]">
                    <div className="flex items-center gap-1.5 border-b border-[#efefed] bg-[#fbfbfa] px-4 py-2.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                        <span className="ml-3 truncate text-[12px] text-gray-400">Minds. NAVI AI · 관리자 대시보드</span>
                    </div>
                    <div className="max-h-[560px] overflow-hidden m:max-h-[300px]">
                        <img className="block w-full" src="/assets/portfolio/mnai/dashboard/home.png" alt="Minds. NAVI AI 관리자 대시보드 화면" />
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
                </div>
            </div>

            {/* 제품 로고 띠 — 노션 홈의 고객사 로고 자리 */}
            <p className="mt-12 text-[13px] text-gray-400 m:mt-10">설계·개발·인허가를 맡은 제품</p>
            <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 m:gap-x-8">
                {PRODUCT_LOGOS.map((l) => (
                    <li key={l.alt}>
                        <img className={`${l.h} w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 m:h-5`} src={l.src} alt={l.alt} />
                    </li>
                ))}
            </ul>
        </section>
    );
}
