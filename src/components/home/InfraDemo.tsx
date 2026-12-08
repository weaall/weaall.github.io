"use client";

/**
 * 히어로 데모 — Minds. NAVI AI 의 인프라 · 보안 구성을 맥 창 안에서 움직이는 흐름으로 보여 준다.
 * 장면 4개(요청 처리 → AI 판정 → 무결성 배포 → 보안 관제)가 이어지고, 선이 앞 단계에서 다음 단계로 그려지며 오른쪽에 로그가 쌓인다.
 * 구성도 배치는 Minds. NAVI AI 아키텍처 그림을 따른다.
 * 내용은 Minds. NAVI AI 상세 페이지(MnaiSections)에 적힌 구성만 쓴다.
 * prefers-reduced-motion 이면 장면을 넘기지 않고 마지막 단계까지 한 번에 보여 준다.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const NCP = "/assets/portfolio/mnai/ncp/";
const S = "/assets/stack/";

export type Node = { x: number; y: number; label: string; icon?: string };
/** jump: 앞 단계와 선으로 잇지 않는다(멀리 떨어진 영역으로 넘어갈 때) */
export type Step = { n: string; log: string; bad?: boolean; jump?: boolean };
export type Zone = { id: string; label: string; has: string[]; inner?: boolean };
/** 제품 하나의 구성도 — 노드 · 장면 · 연결선 · 영역 · 오른쪽 아래 neofetch 정보 */
export type Demo = {
    title: string;
    nodes: Record<string, Node>;
    scenes: { tab: string; color: string; steps: Step[] }[];
    edges: [string, string][];
    zones: Zone[];
    /** 그리는 순서(바깥 → 안) */
    zoneOrder: string[];
    /** 첫 노드 오른쪽으로 같은 픽셀 간격으로 이을 노드들(폭이 좁아도 붙지 않게) */
    chain?: string[];
    logo: string;
    info: [string, string][];
    /** 로그 창 첫 줄 명령. 기본은 쿠버네티스(kubectl) */
    shell?: string;
};

/**
 * 좌표는 구성도 영역 대비 %. 배치는 Minds. NAVI AI 아키텍처 그림(mnai_ncp_arch_origin.png)을 따른다.
 * 왼쪽: 사용자 · 보안 관제 / 가운데: LB → Ingress → Worker Node 파드 / 오른쪽: Private Subnet DB · Object Storage / 아래: Git → Registry · Node Monitoring
 */
/** 열 · 행 격자(구성도 영역 대비 %). 노드는 모두 이 격자 위에 놓여 같은 열 · 같은 줄이 정확히 맞는다 */
const COL = [6, 21, 35.5, 53, 65, 78, 92];
const ROW = [12, 27, 42, 57, 72, 87];

const N: Demo["nodes"] = {
    user: { x: COL[0], y: ROW[0], label: "사용자", icon: NCP + "users.png" },
    // 보안 관제
    ddos: { x: COL[0], y: ROW[1], label: "Anti-DDoS", icon: NCP + "anti-ddos.png" },
    waf: { x: COL[0], y: ROW[2], label: "WAF", icon: S + "nginx.svg" },
    falco: { x: COL[0], y: ROW[3], label: "Falco", icon: S + "falco.svg" },
    clamav: { x: COL[0], y: ROW[4], label: "ClamAV" },
    trivy: { x: COL[0], y: ROW[5], label: "Trivy", icon: S + "trivy.svg" },
    // 진입
    lb: { x: COL[1], y: ROW[0], label: "LB", icon: NCP + "load-balancer.png" },
    ingress: { x: COL[2], y: ROW[0], label: "Ingress", icon: S + "nginx.svg" },
    control: { x: COL[2], y: ROW[3], label: "Control Plane", icon: S + "kubernetes.svg" },
    // Worker Node
    web: { x: COL[3], y: ROW[0], label: "Web Pod", icon: NCP + "kubernetes-service.png" },
    api: { x: COL[3], y: ROW[1], label: "API Pod", icon: NCP + "kubernetes-service.png" },
    image: { x: COL[3], y: ROW[2], label: "Image Pod", icon: NCP + "kubernetes-service.png" },
    ml: { x: COL[3], y: ROW[3], label: "ML Pod", icon: NCP + "kubernetes-service.png" },
    // Private Subnet · 저장소
    mysql: { x: COL[5], y: ROW[0], label: "MySQL", icon: NCP + "cloud-db.png" },
    redis: { x: COL[5], y: ROW[1], label: "Redis", icon: NCP + "cloud-db.png" },
    storage: { x: COL[5], y: ROW[3], label: "Object Storage", icon: NCP + "object-storage.png" },
    // 배포
    git: { x: COL[1], y: ROW[5], label: "Git", icon: S + "git.svg" },
    registry: { x: COL[2], y: ROW[5], label: "Registry", icon: NCP + "container-registry.png" },
    // Node Monitoring
    argo: { x: COL[3], y: ROW[5], label: "Argo CD", icon: S + "argo.svg" },
    grafana: { x: 89.5, y: ROW[5], label: "Grafana", icon: S + "grafana.svg" },
    loki: { x: 64.2, y: ROW[5], label: "Loki", icon: S + "grafana.svg" },
    prom: { x: 76.3, y: ROW[5], label: "Prometheus", icon: S + "prometheus.svg" },
};

const SCENES: Demo["scenes"] = [
    {
        tab: "요청 처리",
        color: "#0075de",
        steps: [
            { n: "user", log: "병원 · 수검자 HTTPS 요청" },
            { n: "lb", log: "Load Balancer 공인 진입점" },
            { n: "ingress", log: "Nginx Ingress · ModSecurity 검사" },
            { n: "web", log: "Web Pod 화면 응답" },
            { n: "api", log: "API Pod 인증 · 권한 · 감사로그" },
            { n: "redis", log: "Redis 세션 · 캐시" },
            { n: "mysql", log: "KMS 봉투 암호화 후 MySQL 저장" },
        ],
    },
    {
        tab: "AI 판정",
        color: "#6d4bc4",
        steps: [
            { n: "api", log: "설문 · 타액 결과로 판정 요청" },
            { n: "ml", log: "ML Serving Pod 판정 보조 연산" },
            { n: "storage", log: "리포트 · 증적 Object Storage 보관" },
        ],
    },
    {
        tab: "무결성 배포",
        color: "#1a8f7a",
        steps: [
            { n: "git", log: "신뢰 키 GPG 서명 커밋" },
            { n: "registry", log: "다이제스트(내용 해시)로 이미지 고정" },
            { n: "control", log: "Argo CD 서명 검증 · 미서명 거부" },
            { n: "ml", log: "Worker Node 반영 · HPA 오토스케일" },
            { n: "argo", log: "파드 이미지 ID로 실제 배포 확인" },
        ],
    },
    {
        tab: "보안 관제",
        color: "#c2410c",
        steps: [
            { n: "user", log: "외부 의심 요청 유입", bad: true },
            { n: "ddos", log: "Anti-DDoS 트래픽 감시" },
            { n: "waf", log: "WAF 공격 패턴 차단 (403)", bad: true },
            { n: "falco", log: "Falco 런타임 침입 탐지" },
            { n: "clamav", log: "ClamAV 악성코드 정기 검사" },
            { n: "trivy", log: "Trivy 이미지 취약점 검사" },
            { n: "loki", log: "전 서비스 로그 통합 검색", jump: true },
            { n: "prom", log: "응답 시간 · 에러율 · 자원 지표" },
            { n: "grafana", log: "경보 통합 · 즉시 알림" },
        ],
    },
];

/** 회색 기본 연결선 — 아키텍처 그림의 화살표 */
const EDGES: Demo["edges"] = [
    ["user", "lb"],
    ["user", "ddos"],
    ["lb", "ingress"],
    ["ingress", "web"],
    ["ingress", "control"],
    ["web", "api"],
    ["api", "image"],
    ["image", "ml"],
    ["web", "mysql"],
    ["api", "redis"],
    ["mysql", "redis"],
    ["ml", "storage"],
    ["ddos", "waf"],
    ["waf", "falco"],
    ["falco", "clamav"],
    ["clamav", "trivy"],
    ["git", "registry"],
    ["registry", "control"],
    ["ml", "argo"],
    ["argo", "loki"],
    ["loki", "prom"],
    ["prom", "grafana"],
];

/**
 * 영역 상자 — 좌표를 손으로 적지 않고, 안에 든 노드(실제 크기를 잰 값)와 하위 영역을 같은 여백으로 둘러싸 계산한다.
 * 계산 순서대로 적는다(하위 영역이 먼저).
 */
const ZONES: Zone[] = [
    { id: "sec", label: "Security Monitoring", has: ["ddos", "waf", "falco", "clamav", "trivy"] },
    { id: "worker", label: "Worker Node · HPA", has: ["web", "api", "image", "ml"], inner: true },
    { id: "k8s", label: "Kubernetes Service", has: ["ingress", "control", "worker"] },
    { id: "private", label: "Private Subnet", has: ["mysql", "redis"] },
    { id: "monitor", label: "Node Monitoring", has: ["argo", "loki", "prom", "grafana"] },
    { id: "ncp", label: "Naver Cloud", has: ["lb", "git", "registry", "storage", "k8s", "private", "monitor"] },
];
/** 그리는 순서(바깥 → 안) */
const ZONE_ORDER = ["ncp", "sec", "k8s", "private", "monitor", "worker"];

const MNAI: Demo = {
    title: "Minds. NAVI AI · 인프라",
    nodes: N,
    scenes: SCENES,
    edges: EDGES,
    zones: ZONES,
    zoneOrder: ZONE_ORDER,
    chain: ["argo", "loki", "prom", "grafana"],
    logo: "/assets/portfolio/mnai/logo-vertical.png",
    info: [
        ["cloud", "NCP · NKS"],
        ["dgmp", "NIDS-ACBAAA-123"],
    ],
};

type Rect = { l: number; t: number; r: number; b: number };

/** 노드 크기(dims)와 구성도 크기로 영역 상자를 계산한다. pad: 좌우 · 아래 여백, top: 이름이 들어갈 위 여백 */
function layoutZones(nodes: Demo["nodes"], zones: Zone[], w: number, h: number, dims: Record<string, [number, number]>, pad: number, top: number) {
    const rects: Record<string, Rect> = {};
    for (const [id, n] of Object.entries(nodes)) {
        const [nw, nh] = dims[id] ?? [0, 0];
        const cx = (n.x * w) / 100;
        const cy = (n.y * h) / 100;
        rects[id] = { l: cx - nw / 2, t: cy - nh / 2, r: cx + nw / 2, b: cy + nh / 2 };
    }
    for (const z of zones) {
        const rs = z.has.map((m) => rects[m]);
        rects[z.id] = {
            l: Math.min(...rs.map((r) => r.l)) - pad,
            t: Math.min(...rs.map((r) => r.t)) - top,
            r: Math.max(...rs.map((r) => r.r)) + pad,
            b: Math.max(...rs.map((r) => r.b)) + pad,
        };
    }
    return rects;
}

/** 두 노드를 가로 → 세로로 꺾어 잇는다(픽셀 좌표). 같은 줄 · 같은 열이면 곧은 선. 픽셀로 그려야 pathLength 로 선을 시작점부터 그릴 수 있다 */
const elbow = (a: Node, b: Node, w: number, h: number) => {
    const X = (v: number) => (v * w) / 100;
    const Y = (v: number) => (v * h) / 100;
    return `${X(a.x)},${Y(a.y)} ${X(b.x)},${Y(a.y)} ${X(b.x)},${Y(b.y)}`;
};

/** 아래 관측 줄은 Argo CD 오른쪽에 같은 픽셀 간격으로 잇는다 — 구성도 폭이 좁아져도 노드끼리 붙지 않게 */
function chain(N: Demo["nodes"], ids: string[] | undefined, dims: Record<string, [number, number]>, w: number): Demo["nodes"] {
    const [first, ...rest] = ids ?? [];
    if (!first || !w || !dims[first]) return N;
    const out = { ...N };
    const gap = w < 500 ? 10 : Math.min(30, w * 0.032);
    let right = (N[first].x * w) / 100 + dims[first][0] / 2;
    for (const id of rest) {
        const nw = dims[id][0];
        out[id] = { ...N[id], x: ((right + gap + nw / 2) / w) * 100 };
        right += gap + nw;
    }
    return out;
}

const STEP_MS = 480;
const HOLD_MS = 1200;

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => {
    const m = matchMedia(REDUCE);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
};

export function InfraDemo({ demo = MNAI }: { demo?: Demo }) {
    const { nodes: N, scenes: SCENES, edges: EDGES, zones: ZONES, zoneOrder: ZONE_ORDER } = demo;
    const [scene, setScene] = useState(0);
    const [rawStep, setStep] = useState(0);
    const still = useSyncExternalStore(
        subscribeMotion,
        () => matchMedia(REDUCE).matches,
        () => false,
    );
    const sc = SCENES[scene];
    // 움직임 줄이기 설정이면 장면을 넘기지 않고 마지막 단계까지 한 번에 보인다
    const step = still ? sc.steps.length - 1 : rawStep;
    const boxRef = useRef<HTMLDivElement>(null);
    const [size, setSize] = useState({ w: 0, h: 0 });
    const nodeRefs = useRef<Record<string, HTMLDivElement | null>>({});
    const [dims, setDims] = useState<Record<string, [number, number]>>({});
    const narrow = size.w > 0 && size.w < 500;

    const NN = chain(N, demo.chain, dims, size.w);
    const zr = Object.keys(dims).length ? layoutZones(NN, ZONES, size.w, size.h, dims, narrow ? 7 : 16, narrow ? 7 : 24) : null;

    useEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        // 크기가 바뀔 때마다 구성도 크기와 노드 크기를 함께 잰다(scale 강조는 offset 크기에 영향이 없다).
        // 모바일은 아이콘 칩 크기로 고정해, 이름이 보였다 사라져도 영역 상자가 흔들리지 않는다
        // 노드도 함께 관찰한다: transition 도중 잰 크기가 남지 않도록 노드 크기가 바뀔 때마다 다시 잰다
        const ro = new ResizeObserver(() => {
            const w = el.clientWidth;
            const h = el.clientHeight;
            const d: Record<string, [number, number]> = {};
            for (const id of Object.keys(N)) {
                const n = nodeRefs.current[id];
                d[id] = w < 500 ? [22, 20] : [n?.offsetWidth ?? 0, n?.offsetHeight ?? 0];
            }
            setSize({ w, h });
            setDims(d);
        });
        ro.observe(el);
        Object.values(nodeRefs.current).forEach((n) => n && ro.observe(n));
        return () => ro.disconnect();
    }, [N]);

    useEffect(() => {
        if (still) return;
        const last = step >= sc.steps.length - 1;
        const t = setTimeout(
            () => {
                if (!last) return setStep((s) => s + 1);
                setScene((v) => (v + 1) % SCENES.length);
                setStep(0);
            },
            last ? HOLD_MS : STEP_MS,
        );
        return () => clearTimeout(t);
    }, [step, scene, still, sc.steps.length, SCENES.length]);

    const go = (k: number) => {
        setScene(k);
        setStep(0);
    };

    const done = sc.steps.slice(0, step + 1);
    const visited = new Set(done.map((s) => s.n));
    const sceneMs = (sc.steps.length - 1) * STEP_MS + HOLD_MS;

    return (
        <div
            className="overflow-hidden rounded-xl border border-[#e3e2e0] bg-white text-left shadow-[0_6px_20px_-10px_rgba(15,15,15,0.1)]"
        >
            {/* 맥 창 상단 — 왼쪽 위 신호등 점 + 장면 탭 */}
            <div className="relative flex h-11 items-center border-b border-[#ecebe9] bg-[#f7f6f4] px-4 m:h-9 m:px-3">
                <div className="flex gap-2 m:gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57] m:h-2 m:w-2" />
                    <span className="h-3 w-3 rounded-full bg-[#febc2e] m:h-2 m:w-2" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840] m:h-2 m:w-2" />
                </div>
                <div className="absolute left-1/2 flex -translate-x-1/2 gap-1">
                    {SCENES.map((s, k) => (
                        <button
                            key={s.tab}
                            onClick={() => go(k)}
                            className={`relative overflow-hidden whitespace-nowrap rounded-md px-3 py-1 text-[13px] transition-colors m:px-2 m:text-[11px] ${k === scene ? "bg-white font-medium text-black/80 shadow-[0_0_0_1px_#e9e9e7]" : "text-black/45 hover:text-black/70"}`}
                        >
                            {s.tab}
                            {k === scene && !still && (
                                <span
                                    key={scene}
                                    className="absolute bottom-0 left-0 h-[2px] animate-[demoBar_linear]"
                                    style={{ backgroundColor: s.color, animationDuration: `${sceneMs}ms` }}
                                />
                            )}
                        </button>
                    ))}
                </div>
                <span className="ml-auto text-[12px] text-black/35 m:hidden">{demo.title}</span>
            </div>

            <div className="flex aspect-[16/9] m:aspect-[4/3]">
                {/* 구성도 */}
                <div className="relative flex-1 bg-[radial-gradient(#e7e6e3_1px,transparent_1px)] [background-size:22px_22px]">
                    <div ref={boxRef} className="absolute inset-x-9 inset-y-8 m:inset-x-3 m:inset-y-3">
                        {zr &&
                            ZONE_ORDER.map((id) => {
                                const z = ZONES.find((v) => v.id === id)!;
                                const r = zr[id];
                                return (
                                    <div
                                        key={id}
                                        className={`absolute rounded-lg border border-dashed ${z.inner ? "border-[#cfd8e3] bg-[#f3f7fb]/70" : "border-[#dad9d6] bg-white/60"}`}
                                        style={{ left: r.l, top: r.t, width: r.r - r.l, height: r.b - r.t }}
                                    >
                                        <span className="absolute left-2.5 top-1.5 whitespace-nowrap text-[9.5px] font-medium tracking-wide text-black/40 m:hidden">
                                            {z.label}
                                        </span>
                                    </div>
                                );
                            })}

                        <svg className="absolute inset-0 h-full w-full" aria-hidden>
                            {EDGES.map(([a, b]) => (
                                <polyline
                                    key={a + b}
                                    points={elbow(NN[a], NN[b], size.w, size.h)}
                                    fill="none"
                                    stroke="#d6d5d2"
                                    strokeWidth="1"
                                    strokeDasharray="3 3"
                                />
                            ))}
                            {done.slice(1).map((s, k) => {
                                if (s.jump) return null;
                                const a = NN[done[k].n];
                                const b = NN[s.n];
                                return (
                                    <polyline
                                        key={`${scene}-${k}`}
                                        points={elbow(a, b, size.w, size.h)}
                                        fill="none"
                                        stroke={sc.color}
                                        strokeWidth="2"
                                        pathLength={1}
                                        strokeDasharray="1"
                                        className="animate-[drawLine_0.35s_ease-out_both]"
                                    />
                                );
                            })}
                        </svg>

                        {Object.entries(NN).map(([id, n]) => {
                            const st = sc.steps.find((s) => s.n === id);
                            const on = visited.has(id);
                            const now = sc.steps[step].n === id;
                            const c = st?.bad && on ? "#dc2626" : sc.color;
                            return (
                                <div
                                    key={id}
                                    ref={(el) => {
                                        nodeRefs.current[id] = el;
                                    }}
                                    className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg border bg-white px-1.5 py-1 text-[11px] font-medium transition-all duration-300 m:gap-1 m:px-1 m:py-0.5 m:text-[8px] ${now ? "z-10 scale-110 shadow-md" : "shadow-sm"} ${!st ? "opacity-45" : ""}`}
                                    style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: on ? c : "#e3e2e0", color: on ? c : "rgba(0,0,0,0.65)" }}
                                >
                                    {n.icon ? (
                                        <img className="h-3.5 w-3.5 object-contain m:h-2.5 m:w-2.5" src={n.icon} alt="" />
                                    ) : (
                                        <span className="h-2 w-2 rounded-full bg-black/25 m:h-1.5 m:w-1.5" />
                                    )}
                                    {/* 모바일은 좁아서 지금 단계만 이름을 보인다 */}
                                    <span className={now ? "" : "m:hidden"}>{n.label}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* 로그 */}
                <div className="flex w-[20%] flex-col gap-1 bg-[#191918] px-4 py-5 font-mono text-[11px] leading-[1.7] m:hidden">
                    <span className="mb-2 text-[11px] text-white/35">$ {demo.shell ?? "kubectl logs -f"} · {sc.tab}</span>
                    {done.map((s, k) => (
                        <span key={`${scene}-${k}`} className="flex animate-[pillIn_0.35s_ease-out] gap-2">
                            <span className={s.bad ? "text-[#f87171]" : "text-[#4ade80]"}>{s.bad ? "✕" : "✓"}</span>
                            <span className="break-keep text-white/80">{s.log}</span>
                        </span>
                    ))}
                    {/* 맨 아래 — 제품 정보를 neofetch 출력처럼 */}
                    <div className="mt-auto border-t border-white/10 pt-4 text-[10px] leading-[1.6]">
                        <span className="text-white/35">$ neofetch</span>
                        <img src={demo.logo} alt="" className="mt-2.5 h-4 w-auto brightness-0 invert" />
                        {demo.info.map(([k, v], i) => (
                            <span key={k} className={`block text-white/45 ${i ? "" : "mt-2"}`}>
                                <span className="inline-block w-12 text-[#7cc4ff]">{k}</span>
                                {v}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            {/* 모바일 — 로그 창 대신 지금 단계 한 줄 */}
            <span
                key={`${scene}-${step}`}
                className="hidden animate-[pillIn_0.35s_ease-out] whitespace-nowrap bg-[#191918] px-3 py-2 font-mono text-[10px] text-white/85 m:block"
            >
                {sc.steps[step].bad ? "✕" : "✓"} {sc.steps[step].log}
            </span>
        </div>
    );
}
