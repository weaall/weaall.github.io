/**
 * Minds. NAVI AI 어플리케이션 아키텍처 — 손으로 그린 SVG.
 *
 * 클라이언트 → Next.js 프론트 → NestJS API → 리포트 · AI 서버, 아래는 데이터 · 보안 계층.
 * 좁은 화면에서는 글자가 너무 작아지지 않게 최소 폭을 두고 가로 스크롤한다.
 */

import { Actor, ArchSvg, Arrow, Band, Box, Chip, Flow, Node } from "@/features/portfolio/components/ArchSvg";

const stack = (f: string) => `/assets/stack/${f}.svg`;
const ncp = (f: string) => `/assets/portfolio/mnai/ncp/${f}.png`;

const store = [
    { icon: stack("mysql"), label: "MySQL", sub: "Cloud DB" },
    { icon: stack("redis"), label: "Redis", sub: "Cloud DB" },
    { icon: ncp("object-storage"), label: "Object Storage", sub: "리포트 · 로그 · 증적" },
    { icon: ncp("kms"), label: "KMS", sub: "봉투 암호화 키" },
];

export function MnaiAppArch() {
    return (
        <ArchSvg id="mnai" color="#1d6f8f" soft="#eef5f8" width={1200} height={610} label="Minds. NAVI AI 어플리케이션 아키텍처">
            {/* 클라이언트 — 두 줄(설문 · 관리)이 왼쪽에서 오른쪽으로 같은 높이로 흐른다 */}
            <Actor cx={80} cy={200} icon={ncp("users")} label="사용자" sub="모바일 설문" />
            <Actor cx={80} cy={360} icon={ncp("users")} label="관리자" sub="PC 대시보드" />

            {/* 프론트엔드 */}
            <Box x={220} y={120} w={230} h={320} title="Next.js" caption="프론트엔드" logo={stack("nextdotjs")} />
            <Node x={240} y={163} w={190} h={74} label="설문 웹" sub="본인인증 · 모바일" />
            <Node x={240} y={323} w={190} h={74} label="관리자 대시보드" sub="역할별 권한" />

            {/* API 서버 — 모든 요청은 인증 · 권한 관문을 지난다 */}
            <Box x={490} y={80} w={360} h={360} title="NestJS" caption="API 서버" logo={stack("nestjs")} />
            <Node x={510} y={130} w={110} h={290} label="인증 · 권한" sub="토큰 · 계정 잠금" tone="soft" />
            <Node x={640} y={130} w={190} h={140} label="도메인 모듈" sub="설문 · 호르몬 · 결과 · 정산" tone="brand" />
            <Node x={640} y={300} w={190} h={120} label="감사로그" sub="전 라우트 기본 적용" tone="soft" />
            <Arrow d="M620 200 H638" />
            <Arrow d="M620 360 H638" dashed />

            {/* 리포트 서버 */}
            <Box x={870} y={120} w={310} h={160} title="리포트 서버" />
            <Node x={886} y={172} w={84} h={60} label="채점 엔진" />
            <Node x={984} y={172} w={84} h={60} label="지표 매핑" tone="soft" />
            <Node x={1082} y={172} w={84} h={60} label="PDF 생성" />
            <Arrow d="M970 202 H982" />
            <Arrow d="M1068 202 H1080" />

            {/* AI 서버 */}
            <Box x={870} y={300} w={310} h={140} title="AI 서버" />
            <Node x={886} y={350} w={135} h={60} label="모델 번들" sub="해시 고정" tone="brand" />
            <Node x={1031} y={350} w={135} h={60} label="기여도 계산" />
            <Arrow d="M1021 380 H1029" />

            {/* 데이터 · 보안 계층 */}
            <Band x={220} y={490} w={960} h={100} title="데이터 · 보안" />
            {store.map((s, i) => (
                <Chip key={s.label} x={236 + i * 236} y={526} w={220} {...s} />
            ))}

            {/* 흐름 선은 상자 위에 그려야 화살촉이 가려지지 않는다 */}
            <Flow d="M104 200 H238" />
            <Flow d="M104 360 H238" />
            <Flow d="M430 200 H508" />
            <Flow d="M430 360 H508" />
            <Flow d="M830 200 H868" />
            <Flow d="M830 245 H852 V370 H868" />
            <Flow d="M670 440 V488" />
            <Flow d="M1025 440 V488" />
        </ArchSvg>
    );
}
