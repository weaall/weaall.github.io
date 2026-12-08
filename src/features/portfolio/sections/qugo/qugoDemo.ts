import type { Demo } from "@/components/home/InfraDemo";

/**
 * QUGO 인프라 데모 — 홈 히어로의 InfraDemo 를 QUGO 구성으로 돌린다.
 * 배치: 왼쪽 경계 방어(CrowdSec → 요청 제한 → Coraza WAF) → Caddy → 앱 · 데이터, 오른쪽 외부 연동, 아래 CI/CD.
 * 내용은 qugo_be_api · qugo_fe_web 의 배포 설정(Caddyfile · docker-compose · GitHub Actions)과 문서에서 확인한 것만 쓴다.
 */

const S = "/assets/stack/";

const COL = [6, 21, 37, 53, 69, 87];
const ROW = [12, 30, 48, 66, 87];

const nodes: Demo["nodes"] = {
    user: { x: COL[0], y: ROW[0], label: "응답자 · 기업", icon: "/assets/portfolio/mnai/ncp/users.png" },
    // 경계 방어 — 요청이 앱에 닿기 전 순서
    crowdsec: { x: COL[1], y: ROW[0], label: "CrowdSec" },
    limit: { x: COL[1], y: ROW[1], label: "Rate limit" },
    waf: { x: COL[1], y: ROW[2], label: "Coraza WAF" },
    // Docker Compose
    caddy: { x: COL[2], y: ROW[0], label: "Caddy", icon: S + "caddy.svg" },
    web: { x: COL[3], y: ROW[0], label: "Next.js", icon: S + "nextdotjs.svg" },
    api: { x: COL[3], y: ROW[1], label: "NestJS API", icon: S + "nestjs.svg" },
    sched: { x: COL[3], y: ROW[2], label: "알림 · 배치", icon: S + "nestjs.svg" },
    pg: { x: COL[4], y: ROW[0], label: "PostgreSQL", icon: S + "postgresql.svg" },
    redis: { x: COL[4], y: ROW[1], label: "Redis", icon: S + "redis.svg" },
    pseudo: { x: COL[4], y: ROW[2], label: "가명 분석 DB", icon: S + "postgresql.svg" },
    backup: { x: COL[4], y: ROW[3], label: "DB 백업" },
    // 외부 연동
    pay: { x: COL[5], y: ROW[0], label: "토스페이먼츠" },
    ai: { x: COL[5], y: ROW[1], label: "Claude API" },
    msg: { x: COL[5], y: ROW[2], label: "문자 · 메일" },
    slack: { x: COL[5], y: ROW[3], label: "Slack 알림" },
    // CI/CD
    git: { x: COL[1], y: ROW[4], label: "GitHub", icon: S + "git.svg" },
    actions: { x: COL[2], y: ROW[4], label: "GitHub Actions", icon: S + "githubactions.svg" },
    ghcr: { x: COL[3], y: ROW[4], label: "GHCR", icon: S + "docker.svg" },
};

const scenes: Demo["scenes"] = [
    {
        tab: "문진 응답",
        color: "#0075de",
        steps: [
            { n: "user", log: "응답자 휴대폰 HTTPS 요청" },
            { n: "crowdsec", log: "CrowdSec 악성 IP 확인" },
            { n: "limit", log: "IP별 요청 제한 통과" },
            { n: "waf", log: "Coraza WAF · OWASP CRS 검사" },
            { n: "caddy", log: "Caddy HTTPS 종료 · 리버스 프록시" },
            { n: "web", log: "Next.js 문진 화면" },
            { n: "api", log: "NestJS 채점 · 결과지 생성" },
            { n: "pg", log: "개인정보 AES-256-GCM 암호화 저장" },
        ],
    },
    {
        tab: "기업 리포트",
        color: "#6d4bc4",
        steps: [
            { n: "sched", log: "미완료 인원 확인" },
            { n: "msg", log: "문자로 응답 독려" },
            { n: "api", log: "회차 마감 · 부서별 집계", jump: true },
            { n: "pseudo", log: "선택 동의한 응답만 가명 테이블 적재" },
            { n: "ai", log: "집계 숫자만 보내 제언 초안 (시험판)", jump: true },
            { n: "web", log: "작은 부서 숨김 · 기업 종합 리포트 PDF", jump: true },
        ],
    },
    {
        tab: "배포",
        color: "#1a8f7a",
        steps: [
            { n: "git", log: "저장소 푸시" },
            { n: "actions", log: "타입 검사 · 린트 · 테스트 · npm audit" },
            { n: "ghcr", log: "컨테이너 이미지 빌드 · GHCR 등록" },
            { n: "sched", log: "VM 에서 이미지 받아 컨테이너 교체" },
        ],
    },
    {
        tab: "보안 · 운영",
        color: "#c2410c",
        steps: [
            { n: "user", log: "외부 의심 요청 유입", bad: true },
            { n: "crowdsec", log: "악성 IP 차단", bad: true },
            { n: "limit", log: "요청 폭주 차단 (429)", bad: true },
            { n: "waf", log: "공격 패턴 차단 (403)", bad: true },
            { n: "api", log: "API 호출 · 관리자 로그인 감사 로그", jump: true },
            { n: "slack", log: "서버 오류 Slack 알림", jump: true },
            { n: "backup", log: "매일 DB 백업 · 14일 보관", jump: true },
        ],
    },
];

const edges: Demo["edges"] = [
    ["user", "crowdsec"],
    ["crowdsec", "limit"],
    ["limit", "waf"],
    ["waf", "caddy"],
    ["caddy", "web"],
    ["web", "api"],
    ["api", "sched"],
    ["web", "pg"],
    ["api", "redis"],
    ["sched", "pseudo"],
    ["pseudo", "backup"],
    ["pg", "pay"],
    ["redis", "ai"],
    ["pseudo", "msg"],
    ["backup", "slack"],
    ["git", "actions"],
    ["actions", "ghcr"],
    ["ghcr", "sched"],
];

const zones: Demo["zones"] = [
    { id: "edge", label: "경계 방어", has: ["crowdsec", "limit", "waf"] },
    { id: "compose", label: "Docker Compose", has: ["caddy", "web", "api", "sched", "pg", "redis", "pseudo", "backup"], inner: true },
    { id: "vm", label: "GCP Compute Engine · 서울", has: ["edge", "compose"] },
    { id: "ext", label: "외부 연동", has: ["pay", "ai", "msg", "slack"] },
    { id: "ci", label: "CI/CD", has: ["git", "actions", "ghcr"] },
];

export const QUGO_DEMO: Demo = {
    title: "QUGO · 인프라",
    nodes,
    scenes,
    edges,
    zones,
    zoneOrder: ["vm", "ext", "ci", "edge", "compose"],
    logo: "/assets/qugo-logo.png",
    shell: "docker logs -f",
    info: [
        ["cloud", "GCP · Compute Engine"],
        ["runtime", "Docker Compose"],
    ],
};
