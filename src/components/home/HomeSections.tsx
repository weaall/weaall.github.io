/**
 * 홈 본문 — 히어로(인프라 흐름 · 제품 카드) 아래에 남기는 것만 둔다.
 *  1) 개인 프로젝트 QUGO
 *  2) 기술 스택
 */

const QUGO_DID = [
    { k: "Infra", c: "#0075de", v: "Docker Compose · Caddy 리버스 프록시 운영, DB 백업" },
    { k: "Security", c: "#c2410c", v: "CrowdSec · Coraza WAF, 필드 암호화, 가명 처리한 분석용 데이터 분리" },
    { k: "Backend", c: "#1a8f7a", v: "NestJS · Prisma · PostgreSQL API, JWT 인증, Redis 캐시" },
    { k: "Frontend", c: "#6d4bc4", v: "문진 응답 · 개인 결과지 · 기업 리포트 · 관리자 대시보드" },
];

const S = "/assets/stack/";

/** 기술 스택 카드 — 히어로 알약과 같은 단색 배경(그라데이션 없음). 칩: 아이콘 + 이름(아이콘 없으면 글자만), 줄마다 가로로 흐른다 */
const SKILLS: { k: string; ink: string; bg: string; icon: React.ReactNode; chips: { n: string; i?: string }[] }[] = [
    {
        k: "인프라 · 보안 · 클라우드",
        ink: "#0075de",
        bg: "#e6f1fc",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4 4 0 0 1-.5 9.5H7Z" />
            </svg>
        ),
        chips: [
            { n: "Naver Cloud", i: "naver" },
            { n: "Google Cloud", i: "googlecloud" },
            { n: "AWS", i: "aws-AWSLambda" },
            { n: "Kubernetes", i: "kubernetes" },
            { n: "Docker", i: "docker" },
            { n: "Argo CD", i: "argo" },
            { n: "GitHub Actions", i: "githubactions" },
            { n: "Nginx · ModSecurity", i: "nginx" },
            { n: "Falco", i: "falco" },
            { n: "Trivy", i: "trivy" },
            { n: "Prometheus", i: "prometheus" },
            { n: "Grafana", i: "grafana" },
        ],
    },
    {
        k: "백엔드 · 프론트엔드",
        ink: "#6d4bc4",
        bg: "#efe9fb",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
            </svg>
        ),
        chips: [
            { n: "Node.js", i: "nodedotjs" },
            { n: "NestJS", i: "nestjs" },
            { n: "Prisma", i: "prisma" },
            { n: "GraphQL", i: "graphql" },
            { n: "PostgreSQL", i: "postgresql" },
            { n: "MySQL", i: "mysql" },
            { n: "Redis", i: "redis" },
            { n: "Next.js", i: "nextdotjs" },
            { n: "React", i: "react" },
            { n: "TypeScript", i: "typescript" },
            { n: "Tailwind CSS", i: "tailwindcss" },
            { n: "Chart.js", i: "chartdotjs" },
        ],
    },
    {
        k: "인허가 · 사이버보안 문서",
        ink: "#c2410c",
        bg: "#fdeee6",
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m9 12 2 2 4-4" />
            </svg>
        ),
        chips: [
            { n: "KS X IEC 62443-4-2" },
            { n: "사이버보안 설계 문서" },
            { n: "SBOM · SOUP 관리" },
            { n: "GPG 이미지 서명 검증", i: "gnuprivacyguard" },
            { n: "KMS 봉투 암호화" },
            { n: "2등급 품목허가" },
            { n: "중대한 변경허가 신청" },
        ],
    },
];

export default function HomeSections() {
    return (
        <div className="flex flex-col">
            {/* 1) 개인 프로젝트 QUGO — 제목을 카드 밖으로 빼서 회사 제품과 다른 프로젝트임을 보인다 */}
            <section className="pt-32 m:pt-20">
                <h2 className="break-keep text-[3.375rem] font-bold leading-[3.5rem] tracking-[-0.117rem] text-black/95 m:text-[2rem] m:leading-[2.4rem] m:tracking-[-0.06rem]">
                    개인 프로젝트
                </h2>
                <a href="/portfolio/qugo" className="group mt-10 grid grid-cols-2 overflow-hidden rounded-xl border border-[#e9e9e7] transition-shadow hover:shadow-[0_2px_10px_rgba(0,0,0,0.04)] m:mt-6 m:grid-cols-1">
                    <div className="flex flex-col p-10 m:p-6">
                        <p className="flex items-center justify-between gap-3 text-[14px] font-medium text-[#5f5e5b]">
                            QUGO · 2026.08 – 현재
                            <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-normal text-black/50">
                                <img src={S + "googlecloud.svg"} alt="" className="h-4 w-auto" />
                                Google Cloud 운영
                            </span>
                        </p>
                        <h3 className="mt-3 break-keep text-[2.25rem] font-bold leading-[1.15] tracking-[-0.035em] text-black/95 m:text-[1.75rem]">기업 마음건강 문진 플랫폼</h3>
                        <dl className="mt-8 flex flex-col gap-3 border-t border-[#ecebe9] pt-6">
                            {QUGO_DID.map((d) => (
                                <div key={d.k} className="grid grid-cols-[5.5rem_1fr] gap-3 text-[14px]">
                                    <dt className="flex items-center gap-1.5 self-start pt-px text-[12px] font-semibold" style={{ color: d.c }}>
                                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: d.c }} />
                                        {d.k}
                                    </dt>
                                    <dd className="break-keep leading-[1.6] text-black/70">{d.v}</dd>
                                </div>
                            ))}
                        </dl>
                        {/* 이미지를 왼쪽에 두어, 글 칸의 오른쪽 위(GCP) · 오른쪽 아래(버튼)가 카드 모서리에 붙는다 */}
                        <div className="mt-auto flex justify-end pt-10">
                            <span className="flex h-11 items-center gap-1.5 rounded-lg bg-[#0075de] px-5 text-[15px] font-medium text-white transition-colors group-hover:bg-[#005bab]">
                                자세히 보기 <span className="transition-transform group-hover:translate-x-0.5">→</span>
                            </span>
                        </div>
                    </div>
                    <div className="order-first flex flex-col items-center justify-center gap-10 bg-[#f9f9f8] p-16 m:order-none m:p-10">
                        <img src="/assets/qugo-logo.png" alt="QUGO" className="w-full max-w-[16rem] object-contain transition-transform duration-300 group-hover:scale-105 m:max-w-[11rem]" />
                        <div className="flex flex-col items-center gap-3">
                            <p className="text-[12px] text-black/45">2026 모두의창업 참여 · 한국핀테크지원센터 멘토링</p>
                            <div className="flex items-center gap-6">
                                <img src="/assets/portfolio/qugo/modu-startup.png" alt="모두의창업" className="h-7 w-auto object-contain" />
                                <img src="/assets/portfolio/qugo/fintech-center-korea.png" alt="한국핀테크지원센터" className="h-7 w-auto object-contain" />
                            </div>
                        </div>
                    </div>
                </a>
            </section>

            {/* 2) 기술 스택 — 평면 카드, 기술 칩이 줄마다 흐른다 */}
            <section id="stack" className="scroll-mt-24 pt-32 pb-40 m:pt-20 m:pb-24">
                <h2 className="break-keep text-[3.375rem] font-bold leading-[3.5rem] tracking-[-0.117rem] text-black/95 m:text-[2rem] m:leading-[2.4rem] m:tracking-[-0.06rem]">
                    기술 스택
                </h2>
                {/* 줄 하나를 4번 반복 → -50% 이동하면 이음새 없이 반복된다. 움직임 줄이기 설정이면 멈춘다 */}
                <style>{`@keyframes skillFlow{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.skill-flow{mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
@media (prefers-reduced-motion: reduce){.skill-flow>div{animation:none!important}}`}</style>
                <ul className="mt-10 grid grid-cols-3 gap-4 m:mt-6 m:grid-cols-1 m:gap-3">
                    {SKILLS.map((k) => {
                        // 칩을 4줄로 나눠 줄마다 반대 방향으로 흐르게 한다. 칩이 적은 줄은 더 많이 반복해 이음새가 안 보이게
                        const rows = [0, 1, 2, 3].map((r) => k.chips.filter((_, idx) => idx % 4 === r)).filter((row) => row.length);
                        return (
                            <li key={k.k} className="flex h-[486px] flex-col overflow-hidden rounded-xl py-7 m:h-[340px] m:py-6" style={{ backgroundColor: k.bg }}>
                                <div className="flex items-center gap-3 px-7 m:px-6">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white" style={{ color: k.ink }}>
                                        {k.icon}
                                    </span>
                                    <p className="text-[20px] font-bold tracking-[-0.02em] text-black/90">{k.k}</p>
                                </div>
                                <div className="skill-flow flex flex-1 flex-col justify-center gap-3">
                                    {rows.map((row, r) => (
                                        <div key={r} className="flex w-max gap-2.5" style={{ animation: `skillFlow ${30 + r * 5}s linear infinite ${r % 2 ? "reverse" : ""}` }}>
                                            {Array.from({ length: row.length < 3 ? 8 : 4 }, () => row)
                                                .flat()
                                                .map((c, idx) => (
                                                    <span
                                                        key={idx}
                                                        aria-hidden={idx >= row.length}
                                                        className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-medium text-black/75"
                                                    >
                                                        {c.i && <img src={`${S}${c.i}.svg`} alt="" className="h-5 w-5 object-contain" />}
                                                        {c.n}
                                                    </span>
                                                ))}
                                        </div>
                                    ))}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}
