"use client";

/**
 * 메인 히어로 — 노션 홈 구조를 따른다.
 * 큰 제목(바뀌는 알약 단어) → 설명 → 버튼 2개 → 대표 제품 인프라 흐름(맥 창) → 프로젝트 목록.
 */

import { useEffect, useState } from "react";
import { InfraDemo } from "@/components/home/InfraDemo";
import { StackOrbit } from "@/components/home/StackOrbit";

/** 맥 창 아래 제품 카드 — 노션 '추천 연결'처럼 회색 칸 가운데 흰 판에 제품 로고를 통째로 두고, 아래에 이름 · 인프라 · 앱 · 결과를 적는다 */
const LIST = [
    { href: "/portfolio/mnai", logo: "/assets/portfolio/mnai/logo-vertical.png", name: "Minds. NAVI AI", what: "AI 우울 판정 보조 · 클라우드형 SaMD", note: "Naver Cloud", cloud: "/assets/stack/ncp.png", app: "Next.js · NestJS · MySQL · Redis", stack: "NKS · Argo CD GitOps · WAF · Falco", done: "DGMP 적합판정 NIDS-ACBAAA-123" },
    { href: "/portfolio/mindsnavi", logo: "/assets/portfolio/minds-navi/minds-navi-logo-horizontal.png", name: "Minds. NAVI", what: "정신건강 분석평가", note: "Google Cloud", cloud: "/assets/stack/googlecloud.svg", app: "React · Next.js · NestJS · Prisma · MySQL", stack: "Compute Engine · Cloud Run · GitHub Actions", done: "2등급 품목허가 제허 25-259호" },
    { href: "/portfolio/cheeu", logo: "/assets/portfolio/medsec/cheeu-logo.png", name: "CHEEU. Forest N", what: "폐쇄망 설치형 VR 훈련", note: "폐쇄망", app: "React · NestJS · nginx", stack: "설치형 컨테이너 · 서명 검증 업데이트", done: "혁신의료기기 제78호 · 품목허가 제허 26-6호" },
    { href: "/portfolio/provelite", logo: "/assets/portfolio/prove-lite/prove_l_logo.png", name: "PROVE Lite", what: "자가 설문 심리지표 평가", note: "AWS", cloud: "/assets/stack/aws.svg", app: "Next.js SSR · Puppeteer PDF", stack: "서버리스 · CloudFormation · GitLab CI/CD", done: "서버리스 이전 · 비용 절감" },
    { href: "/portfolio/medsec", logo: "/assets/portfolio/medsec/mfds-logo.svg", name: "의료기기 사이버보안", what: "3개 제품 보안 설계 · 시험", note: "보안 시험", stack: "ModSecurity · Falco · Trivy · SBOM", done: "KS X IEC 62443-4-2 시험성적서" },
];

function ProjectList() {
    return (
        <ul id="portfolio" className="mt-24 grid w-full scroll-mt-24 grid-cols-6 gap-4 text-left m:mt-14 m:grid-cols-1 m:gap-3">
            {LIST.map((p, i) => (
                <li key={p.href} className={i < 2 ? "col-span-3 m:col-span-1" : "col-span-2 m:col-span-1"}>
                    <a href={p.href} className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/10 bg-white transition-colors hover:border-black/20">
                        <span className={`flex items-center justify-center bg-[#f6f5f4] ${i < 2 ? "h-[220px] m:h-[170px]" : "h-[190px]"}`}>
                            <span className="flex h-[110px] w-[70%] items-center justify-center rounded-2xl bg-white px-8 transition-transform duration-300 group-hover:scale-[1.03]">
                                <img className="max-h-12 max-w-full object-contain" src={p.logo} alt={p.name} />
                            </span>
                        </span>
                        <span className="flex flex-1 flex-col p-5">
                            <span className="flex items-center justify-between gap-3">
                                <b className="text-[17px] font-bold tracking-[-0.01em] text-black/90">{p.name}</b>
                                <span className="flex shrink-0 items-center gap-1.5 rounded-[4px] bg-black/[0.07] px-2 py-0.5 text-[12px] font-medium text-black/55">
                                    {"cloud" in p && <img src={p.cloud} alt="" className="h-3.5 w-auto" />}
                                    {p.note}
                                </span>
                            </span>
                            <span className="mt-0.5 break-keep text-[14px] text-black/50">{p.what}</span>
                            <span className="mt-4 break-keep text-[13px] text-black/70">
                                <b className="mr-1.5 font-semibold text-[#0075de]">Infra</b>
                                {p.stack}
                            </span>
                            {"app" in p && (
                                <span className="mt-1.5 break-keep text-[13px] text-black/70">
                                    <b className="mr-1.5 font-semibold text-[#6d4bc4]">App</b>
                                    {p.app}
                                </span>
                            )}
                            <span className="mt-auto flex items-center justify-between gap-3 pt-4 text-[13px] text-black/55">
                                <span className="break-keep">✓ {p.done}</span>
                                <span className="text-black/35 transition-transform group-hover:translate-x-1">→</span>
                            </span>
                        </span>
                    </a>
                </li>
            ))}
        </ul>
    );
}

/** 알약 안에서 돌아가는 단어 — "○○부터 인허가까지" */
const WORDS = [
    { w: "설계", c: "#0075de", bg: "#e6f1fc" },
    { w: "인프라", c: "#1a8f7a", bg: "#e3f4f0" },
    { w: "보안", c: "#c2410c", bg: "#fdeee6" },
    { w: "시험", c: "#6d4bc4", bg: "#efe9fb" },
];

/**
 * 알약 너비는 가장 긴 단어로 고정한다 — 모든 단어를 같은 그리드 칸에 겹쳐 두고 지금 단어만 보인다.
 * 단어가 바뀌어도 제목의 다른 글자는 움직이지 않는다.
 */
function RotatingPill() {
    const [i, setI] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2400);
        return () => clearInterval(t);
    }, []);

    const cur = WORDS[i];
    return (
        <span className="grid h-[1.12em] shrink-0 items-center overflow-hidden rounded-full transition-colors duration-500" style={{ backgroundColor: cur.bg }}>
            {WORDS.map((w, k) => (
                <span
                    key={k === i ? `on-${i}` : w.w}
                    className={`flex items-center justify-center gap-[0.2em] whitespace-nowrap px-[0.4em] text-[0.8em] tracking-[-0.03em] [grid-area:1/1] ${k === i ? "animate-[pillIn_0.5s_ease-out]" : "invisible"}`}
                    style={{ color: w.c }}
                >
                    <span className="inline-block h-[0.26em] w-[0.26em] rounded-full" style={{ backgroundColor: w.c }} />
                    {w.w}
                </span>
            ))}
        </span>
    );
}

export default function MainBanner() {
    return (
        <section className="flex w-full flex-col items-center text-center">
            <p className="text-[15px] font-medium text-[#5f5e5b] m:text-[13px]">풀스택 개발자 · weaall</p>
            <h1 className="mt-4 flex flex-col items-center whitespace-nowrap text-[5.5rem] font-semibold leading-[1.12] tracking-[-0.048em] text-[#191918] m:mt-3 m:text-[2.05rem]">
                <span className="sr-only">디지털의료기기의 설계 · 인프라 · 보안 · 시험부터 인허가까지</span>
                <span aria-hidden>디지털의료기기의</span>
                <span aria-hidden className="flex items-center gap-[0.16em]">
                    <RotatingPill />
                    부터 인허가까지
                </span>
            </h1>
            <p className="mt-6 max-w-[38rem] break-keep text-[1.25rem] leading-relaxed text-[#5f5e5b] m:mt-4 m:px-2 m:text-[1rem]">
                화면과 API부터 클라우드 인프라, 보안 설계, 인허가 문서까지.
                <br />
                의료기기 소프트웨어를 처음부터 허가까지 만들어 온 풀스택 개발자입니다.
            </p>
            <div className="mt-8 flex gap-3 text-base font-medium m:mt-6 m:text-[15px]">
                <a href="#portfolio" className="flex h-12 items-center rounded-lg bg-[#0075de] px-5 text-white transition-colors hover:bg-[#005bab] m:h-11">
                    포트폴리오 보기
                </a>
                <a href="/me" className="flex h-12 items-center rounded-lg bg-[#e6f3fe] px-5 text-[#005bab] transition-colors hover:bg-[#d4e6fa] m:h-11">
                    소개 보기
                </a>
            </div>

            {/* 대표 제품 인프라 · 보안 흐름 — 맥 창 안에서 GIF 처럼 이어진다 */}
            <div className="mt-16 w-full m:mt-10">
                <InfraDemo />
            </div>
            <StackOrbit />
            <ProjectList />
        </section>
    );
}
