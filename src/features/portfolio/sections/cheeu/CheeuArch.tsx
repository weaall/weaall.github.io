/**
 * CHEEU. Forest N 아키텍처 — 손으로 그린 SVG.
 *
 * 시스템: 치료사 · VR 헤드셋 → 폐쇄망 노트북 위 CheeuForest.exe(관리자 웹 · NestJS · 저장소), 아래는 실행 시 자동 점검.
 * 빌드: 빌드 → 패키징 · 서명, 아래는 산출물.
 * 업데이트: 업데이트 파일 → 검증(서명 · 버전) → 적용(백업 · 교체 · 재검증) → 정상 기동 / 자동 롤백.
 * 데이터: 봉투 암호화 키 계층과 검증된 백업 · 복구 두 줄.
 */

import { Actor, ArchSvg, Arrow, Band, Box, Chip, Flow, Node } from "@/features/portfolio/components/ArchSvg";

const C = "#2f7d46";
const SOFT = "#eaf4ed";

const stack = (f: string) => `/assets/stack/${f}.svg`;
const users = "/assets/portfolio/mnai/ncp/users.png";

export function CheeuSystemArch() {
    const checks = [
        { icon: stack("gcp-securityidentity"), label: "해시 검증", sub: "설정 · 이미지 무결성" },
        { icon: stack("nginx"), label: "인증서 재발급", sub: "IP 변경 시 사설 인증서" },
        { icon: stack("postgresql"), label: "자동 백업", sub: "기동 전 덤프 · 7세대" },
        { icon: stack("gnuprivacyguard"), label: "기기별 비밀값", sub: "누락 시 기동 차단" },
    ];
    return (
        <ArchSvg id="cheeu-sys" color={C} soft={SOFT} width={1200} height={610} label="CHEEU. Forest N 시스템 아키텍처">
            <Actor cx={80} cy={180} icon={users} label="치료사" sub="관리자 웹" />
            <Node x={20} y={320} w={130} h={80} label="VR 헤드셋" sub="훈련 앱" tone="soft" />

            {/* 폐쇄망 노트북 하나에 설치되는 실행 파일 */}
            <Box x={210} y={60} w={970} h={400} title="CheeuForest.exe" caption="폐쇄망 노트북 · 설치형 컨테이너" logo={stack("docker")} />
            <Node x={240} y={143} w={210} h={74} label="관리자 웹" sub="React + Nginx · TLS" />
            <Node x={500} y={110} w={260} h={300} label="NestJS API" sub="REST · SSE · Socket.IO" tone="brand" />
            <Node x={820} y={110} w={330} h={84} label="PostgreSQL" sub="환자 정보 봉투 암호화" />
            <Node x={820} y={218} w={330} h={84} label="Redis" sub="캐시" />
            <Node x={820} y={326} w={330} h={84} label="파일 저장소" sub="음성 · 전사문 · 에셋" />
            <text x={985} y={440} textAnchor="middle" fontSize={12} fill="#787774">
                DB · 캐시는 외부에 열지 않음
            </text>

            <Band x={210} y={500} w={970} h={100} title="실행 시 자동 점검" />
            {checks.map((s, i) => (
                <Chip key={s.label} x={226 + i * 240} y={536} w={226} {...s} />
            ))}

            <Flow d="M104 180 H238" />
            <Flow d="M150 360 H498" />
            <Flow d="M450 180 H498" />
            <Flow d="M760 152 H818" />
            <Flow d="M760 260 H818" />
            <Flow d="M760 368 H818" />
        </ArchSvg>
    );
}

export function CheeuBuildArch() {
    const out = [
        { icon: stack("docker"), label: "설치 파일", sub: "이미지 · 런타임 포함 1.2 GB" },
        { icon: stack("gnuprivacyguard"), label: "해시 목록", sub: "산출물 5개" },
        { icon: stack("jest"), label: "회귀 테스트", sub: "빌드 전 22항목" },
        { icon: stack("git"), label: "SOUP · 라이선스", sub: "고지문 · 부품 목록 동봉" },
    ];
    return (
        <ArchSvg id="cheeu-build" color={C} soft={SOFT} width={1200} height={470} label="CHEEU. Forest N 빌드 · 패키징">
            <Box x={20} y={40} w={560} h={250} title="빌드" caption="단일 명령" />
            <Node x={40} y={120} w={160} h={120} label="소스 스냅샷" />
            <Node x={220} y={120} w={160} h={120} label="이미지 빌드" sub="베이스 버전 고정" tone="soft" />
            <Node x={400} y={120} w={160} h={120} label="기준 해시" sub="이미지 · 설정" />
            <Arrow d="M200 180 H218" />
            <Arrow d="M380 180 H398" />

            <Box x={620} y={40} w={560} h={250} title="패키징 · 서명" caption="사전 · 사후 검증" />
            <Node x={640} y={120} w={160} h={120} label="설치 파일" sub="선행 구성요소 포함" />
            <Node x={820} y={120} w={160} h={120} label="코드 서명" sub="인증서 지문 확인" tone="brand" />
            <Node x={1000} y={120} w={160} h={120} label="검증" sub="서명 · 버전 · 태그" tone="soft" />
            <Arrow d="M800 180 H818" />
            <Arrow d="M980 180 H998" />

            <Band x={20} y={340} w={1160} h={110} title="산출물" />
            {out.map((s, i) => (
                <Chip key={s.label} x={36 + i * 288} y={380} w={274} {...s} />
            ))}

            <Flow d="M560 180 H638" />
            <Flow d="M1080 240 V338" />
        </ArchSvg>
    );
}

export function CheeuUpdateArch() {
    const log = [
        { icon: stack("gnuprivacyguard"), label: "설치 상태", sub: "버전 · 빌드 · 경로 한 곳에" },
        { icon: stack("git"), label: "적용 · 롤백 이력", sub: "갱신마다 기록" },
        { icon: stack("jest"), label: "위변조 회귀 테스트", sub: "변조 · 타 서명 · 무서명 거부" },
    ];
    return (
        <ArchSvg id="cheeu-up" color={C} soft={SOFT} width={1200} height={470} label="CHEEU. Forest N 오프라인 업데이트">
            <Node x={20} y={130} w={140} h={100} label="업데이트 파일" sub="오프라인 반입" tone="soft" />

            <Box x={200} y={40} w={370} h={250} title="검증" caption="실패 시 적용 안 함" />
            <Node x={220} y={130} w={160} h={100} label="서명 검증" tone="brand" />
            <Node x={395} y={130} w={160} h={100} label="버전 확인" sub="다운그레이드 차단" tone="brand" />
            <Arrow d="M380 180 H393" />

            <Box x={610} y={40} w={400} h={250} title="적용" caption="다음 실행 시" />
            <Node x={625} y={130} w={120} h={100} label="백업" />
            <Node x={758} y={130} w={120} h={100} label="파일 교체" />
            <Node x={891} y={130} w={104} h={100} label="해시" sub="재검증" />
            <Arrow d="M745 180 H756" />
            <Arrow d="M878 180 H889" />

            <Node x={1050} y={60} w={130} h={90} label="정상 기동" tone="brand" />
            <Node x={1050} y={200} w={130} h={90} label="자동 롤백" sub="불일치 시" tone="soft" />

            <Band x={20} y={340} w={1160} h={110} title="기록 · 테스트" />
            {log.map((s, i) => (
                <Chip key={s.label} x={36 + i * 384} y={380} w={370} {...s} />
            ))}

            <Flow d="M160 180 H218" />
            <Flow d="M555 180 H623" />
            <Flow d="M995 165 H1020 V105 H1048" />
            <Flow d="M995 195 H1020 V245 H1048" />
        </ArchSvg>
    );
}

export function CheeuDataArch() {
    return (
        <ArchSvg id="cheeu-data" color={C} soft={SOFT} width={1200} height={520} label="CHEEU. Forest N 데이터 보호 · 백업">
            <Box x={20} y={30} w={1160} h={210} title="봉투 암호화" caption="키 계층" />
            <Node x={40} y={100} w={200} h={110} label="마스터 키" sub="설치 시 생성" tone="brand" />
            <Node x={300} y={100} w={200} h={110} label="데이터 키" sub="암호화해 DB 보관" tone="soft" />
            <Node x={560} y={82} w={420} h={62} label="환자 개인정보" sub="저장 시 자동 암호화 · VR 전송 시 마스킹" />
            <Node x={560} y={162} w={420} h={62} label="음성 · 전사문" sub="기기 내 전사 · 암호화 저장 · 외부 전송 없음" />
            <Arrow d="M240 155 H298" />
            <Arrow d="M500 113 H558" />
            <Arrow d="M500 193 H558" />

            <Box x={20} y={280} w={1160} h={210} title="검증된 백업 · 복구" caption="실행할 때마다" />
            <Node x={40} y={350} w={250} h={110} label="자동 덤프" sub="서비스 기동 전" />
            <Node x={330} y={350} w={250} h={110} label="복원 검증" sub="되살릴 수 있는지 확인" tone="soft" />
            <Node x={620} y={350} w={250} h={110} label="7세대 보관" />
            <Node x={910} y={350} w={250} h={110} label="손상 감지 · 복구" sub="시점 안내 · 동의 후 복구" tone="brand" />
            <Flow d="M290 405 H328" />
            <Flow d="M580 405 H618" />
            <Flow d="M870 405 H908" />
        </ArchSvg>
    );
}
