"use client";

import { FeatureRow, TaskCard } from "@/features/portfolio/components";
import { InfraDemo } from "@/components/home/InfraDemo";
import { QUGO_DEMO } from "./qugoDemo";

/**
 * QUGO 상세 — qugo_be_api · qugo_fe_web 저장소(CLAUDE.md · docs · 배포 설정 · 코드)에서 확인한 사실만 쓴다.
 * 대외 표현 규칙: '진단' 대신 평가 · 응답 · 분석, 가격 · 표본 수 · 고객사 이름은 쓰지 않는다.
 * 상담 연계는 심리상담센터로만 쓴다. 화면은 예시 데이터 캡처다.
 * 제품 소개가 아니라 포트폴리오라, 개요 한 판 뒤 기술 → 직무스트레스 분석 AI → 보안 → 화면을 짧은 문장으로만 보인다.
 * 모든 섹션은 라벨 없이 한 줄 제목(FeatureRow 와 같은 글꼴)으로만 연다. 인프라는 홈 히어로의 움직이는 구성도를 쓴다.
 */

const C = "#2c3853";
/** 배너의 '심리상담센터 연계' 강조색 */
const A = "#ec4e25";
const Q = "/assets/portfolio/qugo/";

/** 회사소개서의 '큐고는 무엇을 돌리나요?' 흐름 */
const flow = [
    { who: "직원", label: "휴대폰 응답", sub: "앱 설치 없이 7~10분" },
    { who: "QUGO", label: "자동 채점", sub: "KOSHA 구간표 대조" },
    { who: "직원", label: "개인 결과지", sub: "응답 직후 열람" },
    { who: "인사팀", label: "기업 리포트", sub: "부서 · 차수 비교" },
    { who: "다음 회차", label: "반기 재평가", sub: "같은 기준으로 비교" },
];

/** 분석 엔진 단계 — qugo_be_api lib/survey · organization.report.aggregate 에서 확인한 규칙 */
const engineSteps = [
    { t: "채점", d: "역문항 보정 뒤 영역별 100점 환산, 척도마다 전용 채점 모듈" },
    { t: "등급", d: "KOSHA 성별 사분위 규준과 대조해 낮음 · 보통 · 다소 높음 · 높음" },
    { t: "조직 집계", d: "부서 · 직군별 평균 · 중앙값, 다소 높음 이상 비율, 5명 미만은 숨김" },
    { t: "우선순위", d: "성비 가중 기준값보다 높은 영역을 편차순으로 상위 3개" },
];

const engineStats = [
    { v: "20여 종", l: "척도 채점 모듈" },
    { v: "8개", l: "직무스트레스 영역" },
    { v: "4단계", l: "성별 규준 등급" },
    { v: "5명", l: "최소 집계 단위" },
];

const security = [
    { t: "필드 단위 암호화", d: "키 버전 · 교체 도구, 검색은 HMAC 해시" },
    { t: "동의 기반 가명 처리", d: "선택 동의 응답만 가명 키로 별도 테이블" },
    { t: "기관 격리 · 기본 거부", d: "토큰으로만 기관 범위, 라우트 권한표 테스트" },
    { t: "소집단 보호", d: "적은 인원 부서 결과는 숨김" },
    { t: "경계 방어", d: "CrowdSec · Coraza WAF, Caddy · Throttler 이중 제한" },
    { t: "감사 로그", d: "API 호출 · 관리자 로그인 기록, 민감 값 가림" },
];

const screens = [
    { src: Q + "survey-scale.webp", label: "문진 응답", alt: "QUGO 문진 응답 화면" },
    { src: Q + "report-phone-total.webp", label: "개인 결과지", alt: "QUGO 모바일 결과지" },
    { src: Q + "report-company-v4-p1.jpg", label: "기업 리포트 표지", alt: "QUGO 기업 종합 리포트 표지 (예시 기업)" },
    { src: Q + "report-company-v4-p4.jpg", label: "기업 리포트 요약", alt: "QUGO 기업 종합 리포트 핵심 요약 (예시 데이터)" },
];

/** 섹션 머리 — FeatureRow 의 라벨 · 제목과 같은 글꼴이라 페이지 전체가 한 리듬으로 읽힌다. */
function Head({ title, desc }: { title: string; desc?: string }) {
    return (
        <div className="mb-8 max-w-[760px]">
            <h2 className="break-keep text-[2.25rem] font-bold leading-[1.15] tracking-[-0.04em] text-black/95 m:text-[1.75rem]">{title}</h2>
            {desc && <p className="mt-4 break-keep text-[17px] leading-[1.55] text-black/70">{desc}</p>}
        </div>
    );
}

/** 개요 — 남색 판 위 다섯 단계 한 줄, 아래 줄이 반기 주기를 알린다. */
function Cycle() {
    return (
        <div className="overflow-hidden rounded-3xl p-10 text-white m:p-6" style={{ background: C }}>
            <div className="grid grid-cols-5 m:grid-cols-1 m:gap-8">
                {flow.map((f, i) => (
                    <div key={f.label} className="flex flex-col pr-6 m:pr-0">
                        <div className="flex items-center gap-3">
                            <span className="text-[44px] font-bold leading-none tracking-[-0.04em] text-white/25">{String(i + 1).padStart(2, "0")}</span>
                            {i < flow.length - 1 && <span className="h-px flex-1 bg-gradient-to-r from-white/40 to-white/5 m:hidden" />}
                        </div>
                        <span
                            className="mt-5 w-fit rounded-full px-2.5 py-1 text-[12px] font-semibold"
                            style={f.who === "QUGO" ? { background: A, color: "#fff" } : { background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.85)" }}
                        >
                            {f.who}
                        </span>
                        <h3 className="mt-3 break-keep text-[20px] font-bold tracking-[-0.02em]">{f.label}</h3>
                        <p className="mt-1 break-keep text-[14px] text-white/60">{f.sub}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

/** 흐름 사이 화살표 — 옆에 짧은 설명 */
function Down({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3 py-2 pl-6">
            <svg width="12" height="26" viewBox="0 0 12 26" aria-hidden>
                <path d="M6 0 V22 M1 17 L6 23 L11 17" fill="none" stroke={C} strokeOpacity="0.35" strokeWidth="1.6" />
            </svg>
            <span className="break-keep text-[13px] text-black/50">{text}</span>
        </div>
    );
}

const mono = "font-mono text-[12.5px] leading-[1.7]";

/** 해석 흐름 — 응답 채점 → 규준 등급 → 조직 편차 → 우선 영역. 값은 모양을 보이려는 예시다. */
function EnginePipe() {
    const levels = ["낮음", "보통", "다소 높음", "높음"];
    const prio = [
        { k: "직무요구", d: 6.1 },
        { k: "보상부적절", d: 3.2 },
        { k: "관계갈등", d: 1.8 },
    ];
    return (
        <div className="flex flex-col p-2">
            <div className="rounded-xl border border-[#e6e8ee] bg-[#fafbfc] p-4">
                <div className="flex items-center justify-between text-[12px] font-semibold">
                    <span style={{ color: C }}>채점 · 영역 점수</span>
                    <span className="text-black/35">예시</span>
                </div>
                <div className={`mt-2 text-black/75 ${mono}`}>
                    <div className="flex justify-between gap-3"><span className="text-black/40">역문항 보정</span><span>응답 4 → <b>1</b></span></div>
                    <div className="flex justify-between gap-3"><span className="text-black/40">영역 환산</span><span>(Σ − n) × 100 ÷ 3n</span></div>
                    <div className="flex justify-between gap-3"><span className="text-black/40">직무요구</span><span><b style={{ color: C }}>66.7</b> 점</span></div>
                </div>
            </div>

            <Down text="성별 사분위 규준과 대조" />

            <div className="rounded-xl border border-[#e6e8ee] bg-white p-4">
                <div className="grid grid-cols-4 gap-1">
                    {levels.map((l, i) => (
                        <div key={l} className="flex flex-col gap-1.5">
                            <span className="h-2 rounded-full" style={{ background: C, opacity: 0.15 + i * 0.25, outline: i === 2 ? `2px solid ${A}` : undefined, outlineOffset: 2 }} />
                            <span className={`text-center text-[12px] ${i === 2 ? "font-bold" : "text-black/45"}`} style={i === 2 ? { color: A } : undefined}>
                                {l}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <Down text="부서 · 직군으로 묶고 성비 가중 기준값과 비교" />

            <div className="rounded-xl p-4 text-white" style={{ background: C }}>
                <div className="flex items-center justify-between text-[12px] font-semibold">
                    <span>우선 영역 · 기준값 대비 편차</span>
                    <span className="text-white/45">상위 3개</span>
                </div>
                <div className="mt-3 flex flex-col gap-2">
                    {prio.map((p, i) => (
                        <div key={p.k} className="grid grid-cols-[72px_1fr_44px] items-center gap-3 text-[13px]">
                            <span className="text-white/80">{p.k}</span>
                            <span className="h-2 rounded-full bg-white/10">
                                <span className="block h-2 rounded-full" style={{ width: `${(p.d / 6.1) * 100}%`, background: i === 0 ? A : "rgba(255,255,255,0.55)" }} />
                            </span>
                            <span className={`text-right tabular-nums ${mono}`}>+{p.d}</span>
                        </div>
                    ))}
                </div>
                <p className="mt-3 text-[12px] text-white/50">→ KOSHA 가이드 7장 개선 조치와 연결</p>
            </div>
        </div>
    );
}

/** 분석 엔진 — 네 단계 한 줄씩과 규칙 숫자 */
function EngineProcess() {
    return (
        <div className="grid grid-cols-[3fr_1fr] gap-4 m:grid-cols-1">
            <div className="grid grid-cols-4 gap-px overflow-hidden rounded-2xl bg-[#e6e8ee] m:grid-cols-2">
                {engineSteps.map((st, i) => (
                    <div key={st.t} className="bg-white p-5">
                        <p className="text-[12px] font-semibold tracking-[0.1em]" style={{ color: i === 3 ? A : C }}>
                            0{i + 1} {st.t}
                        </p>
                        <p className="mt-2 break-keep text-[14px] leading-[1.5] text-black/65">{st.d}</p>
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl p-5 text-white" style={{ background: C }}>
                {engineStats.map((e) => (
                    <div key={e.l}>
                        <p className="text-[22px] font-bold tracking-[-0.03em]">{e.v}</p>
                        <p className="break-keep text-[12px] text-white/60">{e.l}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function QugoSections() {
    return (
        <div className="flex w-full flex-col">
            {/* 개요 */}
            <div>
                <Head title="서비스 흐름" />
                <Cycle />
            </div>

            {/* 기술 */}
            <div className="pt-28">
                <Head title="GCP 인프라 아키텍처" />
                <div className="flex flex-col gap-6">
                    <InfraDemo demo={QUGO_DEMO} />
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="WAF · 침입 차단" bullets={["Caddy 커스텀 빌드 + Coraza WAF · CrowdSec", "컨테이너는 비 root 사용자로 실행"]} />
                        <TaskCard index={2} color={C} title="CI/CD 배포 파이프라인" bullets={["tsc · eslint · jest · npm audit → GHCR", "액션은 커밋 해시로 고정"]} />
                        <TaskCard index={3} color={C} title="단일 채점 라이브러리" bullets={["20여 종 척도를 한 채점 라이브러리로", "등급표를 한 곳에 두어 화면 간 불일치 차단"]} />
                    </div>
                </div>
            </div>

            {/* 직무스트레스 분석 AI */}
            <div className="pt-28">
                <FeatureRow
                    title="QUGO 직무스트레스 분석 AI"
                    desc="응답을 8개 영역 점수로 환산하고 KOSHA 성별 규준으로 등급을 판정한 뒤, 조직 데이터에서 먼저 개선해야 할 영역을 찾아 조치까지 연결합니다."
                    color={C}
                    points={[
                        { title: "개인 해석", items: ["역문항 보정 · 영역별 100점 환산", "KOSHA 성별 사분위 규준으로 4단계 등급"] },
                        { title: "조직 해석", items: ["성비 가중 기준값 대비 영역 편차", "편차가 큰 영역 상위 3개와 부담 문항 추출"] },
                    ]}
                    visual={<EnginePipe />}
                    below={<EngineProcess />}
                />
            </div>

            {/* 보안 · 개인정보 */}
            <div className="pt-28">
                <Head title="보안 · 개인정보 보호" />
                <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-[#e6e8ee] m:grid-cols-1">
                    {security.map((x) => (
                        <div key={x.t} className="bg-white p-6">
                            <h3 className="text-[16px] font-bold tracking-[-0.01em] text-black/90">{x.t}</h3>
                            <p className="mt-1.5 break-keep text-[14px] leading-[1.5] text-black/55">{x.d}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* 화면 */}
            <div className="pt-28">
                <Head title="응답자 · 기업 화면" />
                <div className="grid grid-cols-4 gap-4 m:grid-cols-2">
                    {screens.map((x) => (
                        <figure key={x.label} className="flex flex-col gap-2">
                            <div className="h-[22rem] overflow-hidden rounded-xl border border-[#ecebe9] bg-[#f6f5f4] m:h-[16rem]">
                                <img className="w-full" src={x.src} alt={x.alt} />
                            </div>
                            <figcaption className="text-[13px] font-semibold text-black/60">{x.label}</figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </div>
    );
}
