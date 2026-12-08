import type { Demo } from "@/components/home/InfraDemo";

/**
 * CHEEU. Forest N 인프라 데모 — 홈 히어로의 InfraDemo 를 CHEEU 구성으로 돌린다.
 * 배치: 왼쪽 사용자 · VR → Edge → Rancher Desktop 컨테이너(Nginx · 웹 · API · 데이터), 오른쪽 설치 관리자(NSIS), 아래 런처 실행 점검.
 * 내용은 cheeu-installer · cheeu-api · cheeu-front 저장소와 v2.0.0 구성요소 문서에서 확인한 것만 쓴다.
 */

const S = "/assets/stack/";
const NCP = "/assets/portfolio/mnai/ncp/";

const COL = [6, 21, 36, 52, 68, 87];
const ROW = [12, 30, 48, 66, 87];

const nodes: Demo["nodes"] = {
    admin: { x: COL[0], y: ROW[0], label: "관리자 · 치료사", icon: NCP + "users.png" },
    vr: { x: COL[0], y: ROW[2], label: "Meta Quest VR" },
    edge: { x: COL[1], y: ROW[0], label: "Edge 앱 모드" },
    // Rancher Desktop · Docker Compose
    nginx: { x: COL[2], y: ROW[0], label: "Nginx", icon: S + "nginx.svg" },
    front: { x: COL[3], y: ROW[0], label: "관리자 웹", icon: S + "react.svg" },
    api: { x: COL[3], y: ROW[1], label: "NestJS API", icon: S + "nestjs.svg" },
    socket: { x: COL[3], y: ROW[2], label: "Socket.IO · SSE", icon: S + "socketdotio.svg" },
    whisper: { x: COL[3], y: ROW[3], label: "Whisper 전사" },
    pg: { x: COL[4], y: ROW[0], label: "PostgreSQL", icon: S + "postgresql.svg" },
    redis: { x: COL[4], y: ROW[1], label: "Redis", icon: S + "redis.svg" },
    kms: { x: COL[4], y: ROW[2], label: "KMS 봉투 암호화", icon: NCP + "kms.png" },
    backup: { x: COL[4], y: ROW[3], label: "DB 백업" },
    // 설치 관리자
    update: { x: COL[5], y: ROW[0], label: "업데이트 파일" },
    sign: { x: COL[5], y: ROW[1], label: "서명자 지문" },
    ver: { x: COL[5], y: ROW[2], label: "버전 비교" },
    hash: { x: COL[5], y: ROW[3], label: "SHA-256 · 롤백" },
    // 런처 실행 점검
    launcher: { x: COL[1], y: ROW[4], label: "CheeuForest.exe" },
    check: { x: COL[2], y: ROW[4], label: "무결성 점검" },
    cert: { x: COL[3], y: ROW[4], label: "TLS 인증서" },
    fw: { x: COL[4], y: ROW[4], label: "방화벽" },
};

const scenes: Demo["scenes"] = [
    {
        tab: "훈련 관리",
        color: "#0075de",
        steps: [
            { n: "admin", log: "치료사 노트북에서 접속" },
            { n: "edge", log: "Edge 앱 모드 전체화면" },
            { n: "nginx", log: "Nginx TLS 443 · 사설 인증서" },
            { n: "front", log: "환자 · 기기 · 훈련 관리 화면" },
            { n: "api", log: "JWT · 역할 권한 · 감사로그" },
            { n: "redis", log: "토큰 화이트리스트 확인" },
            { n: "kms", log: "환자 정보 봉투 암호화" },
            { n: "pg", log: "PostgreSQL 저장" },
        ],
    },
    {
        tab: "VR 연동",
        color: "#6d4bc4",
        steps: [
            { n: "vr", log: "VR 기기 무선 LAN 접속" },
            { n: "nginx", log: "VR 전용 경로로 진입" },
            { n: "api", log: "기기 키 인증 · 마스킹 환자 정보" },
            { n: "socket", log: "훈련 명령 · 진행률 실시간 전송" },
            { n: "whisper", log: "녹음 답변 기기 내 전사" },
            { n: "kms", log: "녹음 · 전사 결과 암호화 저장" },
        ],
    },
    {
        tab: "실행 점검",
        color: "#1a8f7a",
        steps: [
            { n: "launcher", log: "메인 앱 CheeuForest.exe 실행" },
            { n: "check", log: "설정 · 이미지 SHA-256 검증" },
            { n: "cert", log: "접속 IP 확인 · 인증서 재발급" },
            { n: "fw", log: "필요한 포트만 방화벽 개방" },
            { n: "backup", log: "DB 덤프 · 복원 가능 여부 검증" },
            { n: "nginx", log: "컨테이너 기동 · 스키마 적용", jump: true },
            { n: "edge", log: "Edge 앱 모드로 화면 표시" },
        ],
    },
    {
        tab: "오프라인 업데이트",
        color: "#c2410c",
        steps: [
            { n: "update", log: "서명된 업데이트 파일 반입" },
            { n: "sign", log: "Authenticode 서명자 지문 확인" },
            { n: "ver", log: "버전 비교 · 다운그레이드 차단", bad: true },
            { n: "hash", log: "SHA-256 불일치 시 자동 롤백" },
            { n: "launcher", log: "다음 실행 시 메인 앱이 먼저 검증", jump: true },
        ],
    },
];

const edges: Demo["edges"] = [
    ["admin", "edge"],
    ["edge", "nginx"],
    ["vr", "nginx"],
    ["nginx", "front"],
    ["front", "api"],
    ["api", "socket"],
    ["socket", "whisper"],
    ["front", "pg"],
    ["api", "redis"],
    ["pg", "redis"],
    ["redis", "kms"],
    ["kms", "backup"],
    ["update", "sign"],
    ["sign", "ver"],
    ["ver", "hash"],
    ["launcher", "check"],
    ["check", "cert"],
    ["cert", "fw"],
    ["fw", "backup"],
];

const zones: Demo["zones"] = [
    { id: "compose", label: "Rancher Desktop · Docker Compose", has: ["nginx", "front", "api", "socket", "whisper", "pg", "redis", "kms", "backup"], inner: true },
    { id: "nsis", label: "설치 관리자 · NSIS", has: ["update", "sign", "ver", "hash"] },
    { id: "boot", label: "런처 실행 점검", has: ["launcher", "check", "cert", "fw"] },
    { id: "pc", label: "단독 노트북 · Windows 11 · 폐쇄망", has: ["edge", "compose", "nsis", "boot"] },
];

export const CHEEU_DEMO: Demo = {
    title: "CHEEU. Forest N · 인프라",
    nodes,
    scenes,
    edges,
    zones,
    zoneOrder: ["pc", "nsis", "boot", "compose"],
    logo: "/assets/portfolio/medsec/cheeu-logo.png",
    shell: "docker logs -f",
    info: [
        ["runtime", "Rancher Desktop · WSL2"],
        ["net", "폐쇄망 · 인터넷 없음"],
    ],
};
