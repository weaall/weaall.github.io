/**
 * Minds. NAVI 시스템 · 어플리케이션 아키텍처 — 손으로 그린 SVG.
 *
 * 시스템: 수검자 · 기관 → Compute Engine(PM2) 위 웹 · API → Cloud Run PDF 렌더러 · 외부 연동, 아래는 데이터 · 배포.
 * 서비스 플로우: 기관 · 수검자 · 플랫폼 · 검사기관 네 줄을 오가는 B2B2C 흐름.
 * 어플리케이션: 설문 SPA · 콘솔 → NestJS(Guards → 역할별 모듈 · 판정 로직) → 큐 · 소켓 · 외부, 아래는 데이터.
 */

import { Actor, ArchSvg, Arrow, Band, Box, Chip, Flow, INK, LINE, MUTED, Node } from "@/features/portfolio/components/ArchSvg";

const C = "#1a8f7a";
const SOFT = "#e8f4f1";

const stack = (f: string) => `/assets/stack/${f}.svg`;
const users = "/assets/portfolio/mnai/ncp/users.png";

export function MindsNaviSystemArch() {
    const data = [
        { icon: stack("mysql"), label: "MySQL", sub: "Prisma · 운영 데이터" },
        { icon: stack("redis"), label: "Redis", sub: "캐시 · 세션 · 큐" },
        { icon: stack("githubactions"), label: "GitHub Actions", sub: "프론트 3종 · API 배포" },
        { icon: stack("gcp-securityidentity"), label: "Workload Identity", sub: "키 파일 없는 배포 인증" },
    ];
    return (
        <ArchSvg id="mnv-sys" color={C} soft={SOFT} width={1200} height={610} label="Minds. NAVI 시스템 아키텍처">
            <Actor cx={80} cy={180} icon={users} label="수검자" sub="모바일 설문" />
            <Actor cx={80} cy={360} icon={users} label="병원 · 기관" sub="PC 콘솔" />

            {/* VM 한 대 위에 웹 · API 를 PM2 로 */}
            <Box x={210} y={80} w={510} h={380} title="Compute Engine" caption="PM2" logo={stack("gcp-computeengine")} />
            <Node x={230} y={143} w={200} h={74} label="설문 웹" sub="React · Vite" />
            <Node x={230} y={323} w={200} h={74} label="병원 · B2B 콘솔" sub="Next.js" />
            <Node x={470} y={130} w={230} h={170} label="API 서버" sub="NestJS · Socket.IO" tone="brand" />
            <Node x={470} y={320} w={230} h={100} label="작업 큐" sub="PDF · 알림 비동기" tone="soft" />
            <Arrow d="M585 300 V318" />

            {/* PDF 렌더링은 따로 떼어 낸다 */}
            <Box x={760} y={80} w={420} h={180} title="Cloud Run" caption="렌더링 분리" logo={stack("gcp-cloudrun")} />
            <Node x={780} y={135} w={180} h={90} label="PDF 렌더러" sub="브라우저 재사용" tone="brand" />
            <Node x={980} y={135} w={180} h={90} label="결과지" sub="KO / EN · PDF · 이미지" tone="soft" />
            <Arrow d="M960 180 H978" />

            <Box x={760} y={280} w={420} h={180} title="외부 연동" />
            <Node x={776} y={335} w={124} h={90} label="알림톡" sub="SMS 대체 발송" />
            <Node x={908} y={335} w={124} h={90} label="본인인증" sub="휴대폰" />
            <Node x={1040} y={335} w={124} h={90} label="검사기관" sub="타액 분석 결과" />

            <Band x={210} y={500} w={970} h={100} title="데이터 · 배포" />
            {data.map((s, i) => (
                <Chip key={s.label} x={226 + i * 240} y={536} w={226} {...s} />
            ))}

            <Flow d="M104 180 H228" />
            <Flow d="M104 360 H228" />
            <Flow d="M430 180 H468" />
            <Flow d="M430 360 H450 V250 H468" />
            <Flow d="M700 180 H778" />
            <Flow d="M700 380 H774" />
            <Flow d="M585 420 V498" />
        </ArchSvg>
    );
}

export function MindsNaviAppArch() {
    const data = [
        { icon: stack("prisma"), label: "Prisma", sub: "스키마 · 마이그레이션" },
        { icon: stack("mysql"), label: "MySQL", sub: "설문 · 검체 · 정산" },
        { icon: stack("redis"), label: "Redis", sub: "세션 · 큐" },
        { icon: stack("gcp-networking"), label: "검사기관 연동", sub: "외부 IP 허용 목록" },
    ];
    return (
        <ArchSvg id="mnv-app" color={C} soft={SOFT} width={1200} height={610} label="Minds. NAVI 어플리케이션 아키텍처">
            <Actor cx={80} cy={180} icon={users} label="수검자" sub="QR · 알림톡 링크" />
            <Actor cx={80} cy={360} icon={users} label="본사 · 총판" sub="대리점 · 병원" />

            {/* 프론트엔드 3종 중 둘 */}
            <Box x={210} y={100} w={230} h={160} title="설문 SPA" caption="React · Vite" logo={stack("react")} />
            <Node x={228} y={143} w={194} h={74} label="인증 · 설문 · 키트" sub="한 · 영 문항" />
            <Box x={210} y={280} w={230} h={160} title="콘솔" caption="Next.js" logo={stack("nextdotjs")} />
            <Node x={228} y={323} w={194} h={74} label="역할별 콘솔" sub="운영 · 정산 · QR" />

            {/* 모든 요청은 Guards 를 지난다 */}
            <Box x={480} y={60} w={400} h={380} title="NestJS" caption="API 서버" logo={stack("nestjs")} />
            <Node x={500} y={110} w={110} h={310} label="Guards" sub="JWT · 역할 · IP" tone="soft" />
            <Node x={630} y={110} w={230} h={140} label="역할별 모듈" sub="본사 · 총판 · 대리점 · 병원" tone="brand" />
            <Node x={630} y={270} w={230} h={150} label="판정 로직" sub="심리 · 호르몬 · 종합 등급" tone="soft" />
            <Arrow d="M610 180 H628" />
            <Arrow d="M610 345 H628" />

            <Box x={910} y={100} w={270} h={160} title="비동기 · 실시간" />
            <Node x={926} y={150} w={112} h={70} label="작업 큐" sub="PDF · 알림" />
            <Node x={1052} y={150} w={112} h={70} label="Socket.IO" sub="중복 로그인 종료" />

            <Box x={910} y={300} w={270} h={140} title="외부 실행" />
            <Node x={926} y={350} w={112} h={66} label="PDF 렌더러" sub="Cloud Run" tone="brand" />
            <Node x={1052} y={350} w={112} h={66} label="알림톡" sub="SMS 대체" />

            <Band x={210} y={490} w={970} h={100} title="데이터 · 연동" />
            {data.map((s, i) => (
                <Chip key={s.label} x={226 + i * 240} y={526} w={226} {...s} />
            ))}

            <Flow d="M104 180 H226" />
            <Flow d="M104 360 H226" />
            <Flow d="M422 180 H498" />
            <Flow d="M422 360 H498" />
            <Flow d="M860 185 H924" />
            <Flow d="M860 345 H895 V383 H924" />
            <Flow d="M745 420 V488" />
        </ArchSvg>
    );
}

const lanes = [
    { label: "병원 · 기관", sub: "B2B 고객" },
    { label: "수검자", sub: "모바일" },
    { label: "Minds. NAVI", sub: "API · 판정" },
    { label: "검사기관", sub: "타액 분석" },
];
/** 줄 i 의 가운데 y */
const ly = (i: number) => 90 + i * 110;

export function MindsNaviFlow() {
    const steps: { lane: number; x: number; label: string; sub?: string; tone?: "brand" | "soft" }[] = [
        { lane: 0, x: 170, label: "링크 · QR 발급", sub: "기관별 설문" },
        { lane: 1, x: 320, label: "본인인증", sub: "문자 · 휴대폰" },
        { lane: 1, x: 470, label: "심리 설문", sub: "6종 지표 · 한 · 영" },
        { lane: 1, x: 620, label: "키트 신청", sub: "타액 채취" },
        { lane: 3, x: 770, label: "타액 분석", sub: "Cortisol · DHEA" },
        { lane: 2, x: 920, label: "통합 판정", sub: "심리 + 호르몬", tone: "brand" },
        { lane: 2, x: 1070, label: "결과지 생성", sub: "KO / EN · PDF", tone: "soft" },
        { lane: 1, x: 1070, label: "알림톡 수신", sub: "결과지 링크" },
        { lane: 0, x: 1070, label: "결과 조회", sub: "운영 · 정산" },
    ];
    return (
        <ArchSvg id="mnv-flow" color={C} soft={SOFT} width={1260} height={480} label="Minds. NAVI 서비스 플로우">
            {lanes.map((l, i) => (
                <g key={l.label}>
                    <rect x={10} y={ly(i) - 50} width={1240} height={100} rx={14} fill={i % 2 ? "#fff" : "#f8faf9"} stroke={LINE} strokeWidth={1} />
                    <text x={30} y={ly(i) - 2} fontSize={15} fontWeight={800} fill={INK}>
                        {l.label}
                    </text>
                    <text x={30} y={ly(i) + 17} fontSize={12} fill={MUTED}>
                        {l.sub}
                    </text>
                </g>
            ))}
            {steps.map((s) => (
                <Node key={s.label} x={s.x} y={ly(s.lane) - 30} w={130} h={60} label={s.label} sub={s.sub} tone={s.tone} />
            ))}
            <Flow d={`M235 ${ly(0) + 30} V${ly(1)} H318`} />
            <Arrow d={`M450 ${ly(1)} H468`} />
            <Arrow d={`M600 ${ly(1)} H618`} />
            <Flow d={`M685 ${ly(1) + 30} V${ly(3)} H768`} />
            <Flow d={`M900 ${ly(3)} H985 V${ly(2) + 32}`} />
            <Arrow d={`M1050 ${ly(2)} H1068`} />
            <Flow d={`M1135 ${ly(2) - 30} V${ly(1) + 32}`} />
            <Flow d={`M1200 ${ly(2)} H1228 V${ly(0)} H1202`} />
        </ArchSvg>
    );
}
