/**
 * Minds. NAVI AI 어플리케이션 아키텍처 — 손으로 그린 SVG.
 *
 * 클라이언트 → Next.js 프론트 → NestJS API → 리포트 · AI 서버, 아래는 데이터 · 보안 계층.
 * 선 위 점선이 흐르는 애니메이션은 CSS 로만 돌리고, 동작 줄이기 설정이면 멈춘다.
 * 좁은 화면에서는 글자가 너무 작아지지 않게 최소 폭을 두고 가로 스크롤한다.
 */

const C = "#1d6f8f";
const SOFT = "#eef5f8";
const LINE = "#e3e8ec";
const INK = "#191918";
const MUTED = "#787774";

const stack = (f: string) => `/assets/stack/${f}.svg`;
const ncp = (f: string) => `/assets/portfolio/mnai/ncp/${f}.png`;

function Node({ x, y, w, h, label, sub, tone = "plain" }: { x: number; y: number; w: number; h: number; label: string; sub?: string; tone?: "plain" | "soft" | "brand" }) {
    const fill = tone === "brand" ? C : tone === "soft" ? SOFT : "#fff";
    const ink = tone === "brand" ? "#fff" : INK;
    const subInk = tone === "brand" ? "rgba(255,255,255,0.78)" : MUTED;
    const cy = y + h / 2;
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={12} fill={fill} stroke={tone === "plain" ? LINE : "none"} strokeWidth={1.5} />
            <text x={x + w / 2} y={sub ? cy - 4 : cy + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={ink}>
                {label}
            </text>
            {sub && (
                <text x={x + w / 2} y={cy + 16} textAnchor="middle" fontSize={12} fill={subInk}>
                    {sub}
                </text>
            )}
        </g>
    );
}

function Box({ x, y, w, h, title, caption, logo }: { x: number; y: number; w: number; h: number; title: string; caption?: string; logo?: string }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={16} fill="#fbfcfd" stroke={LINE} strokeWidth={1.5} />
            {logo ? <image href={logo} x={x + 18} y={y + 18} width={18} height={18} /> : <circle cx={x + 26} cy={y + 27} r={5} fill={C} />}
            <text x={x + (logo ? 44 : 40)} y={y + 33} fontSize={16} fontWeight={800} fill={INK}>
                {title}
            </text>
            {caption && (
                <text x={x + w - 18} y={y + 32} textAnchor="end" fontSize={12} fill={MUTED}>
                    {caption}
                </text>
            )}
        </g>
    );
}

const Flow = ({ d }: { d: string }) => (
    <g>
        <path d={d} fill="none" stroke="#c9d6dd" strokeWidth={2} markerEnd="url(#mnai-arrow)" />
        <path d={d} fill="none" stroke={C} strokeWidth={2} className="mnai-flow" />
    </g>
);

const store = [
    { icon: stack("mysql"), label: "MySQL", sub: "Cloud DB" },
    { icon: stack("redis"), label: "Redis", sub: "Cloud DB" },
    { icon: ncp("object-storage"), label: "Object Storage", sub: "리포트 · 로그 · 증적" },
    { icon: ncp("kms"), label: "KMS", sub: "봉투 암호화 키" },
];

export function MnaiAppArch() {
    return (
        <div className="w-full overflow-x-auto">
            <svg viewBox="0 0 1200 610" className="w-full min-w-[900px] h-auto" role="img" aria-label="Minds. NAVI AI 어플리케이션 아키텍처">
                <defs>
                    <marker id="mnai-arrow" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" fill={C} />
                    </marker>
                    <style>{`.mnai-flow{stroke-dasharray:4 14;animation:mnai-flow 1.1s linear infinite}@keyframes mnai-flow{to{stroke-dashoffset:-36}}@media (prefers-reduced-motion:reduce){.mnai-flow{animation:none;opacity:0}}`}</style>
                </defs>

                {/* 클라이언트 — 두 줄(설문 · 관리)이 왼쪽에서 오른쪽으로 같은 높이로 흐른다 */}
                {[
                    { cy: 200, label: "사용자", sub: "모바일 설문" },
                    { cy: 360, label: "관리자", sub: "PC 대시보드" },
                ].map((c) => (
                    <g key={c.label}>
                        <image href={ncp("users")} x={60} y={c.cy - 20} width={40} height={40} />
                        <text x={80} y={c.cy + 40} textAnchor="middle" fontSize={14} fontWeight={700} fill={INK}>
                            {c.label}
                        </text>
                        <text x={80} y={c.cy + 57} textAnchor="middle" fontSize={12} fill={MUTED}>
                            {c.sub}
                        </text>
                    </g>
                ))}

                {/* 프론트엔드 */}
                <Box x={220} y={120} w={230} h={320} title="Next.js" caption="프론트엔드" logo={stack("nextdotjs")} />
                <Node x={240} y={163} w={190} h={74} label="설문 웹" sub="본인인증 · 모바일" />
                <Node x={240} y={323} w={190} h={74} label="관리자 대시보드" sub="역할별 권한" />

                {/* API 서버 — 모든 요청은 인증 · 권한 관문을 지난다 */}
                <Box x={490} y={80} w={360} h={360} title="NestJS" caption="API 서버" logo={stack("nestjs")} />
                <Node x={510} y={130} w={110} h={290} label="인증 · 권한" sub="토큰 · 계정 잠금" tone="soft" />
                <Node x={640} y={130} w={190} h={140} label="도메인 모듈" sub="설문 · 호르몬 · 결과 · 정산" tone="brand" />
                <Node x={640} y={300} w={190} h={120} label="감사로그" sub="전 라우트 기본 적용" tone="soft" />
                <path d="M620 200 H638" stroke={C} strokeWidth={2} markerEnd="url(#mnai-arrow)" />
                <path d="M620 360 H638" stroke={C} strokeWidth={2} strokeDasharray="3 3" markerEnd="url(#mnai-arrow)" />

                {/* 리포트 서버 */}
                <Box x={870} y={120} w={310} h={160} title="리포트 서버" />
                <Node x={886} y={172} w={84} h={60} label="채점 엔진" />
                <Node x={984} y={172} w={84} h={60} label="지표 매핑" tone="soft" />
                <Node x={1082} y={172} w={84} h={60} label="PDF 생성" />
                <path d="M970 202 H982" stroke={C} strokeWidth={2} markerEnd="url(#mnai-arrow)" />
                <path d="M1068 202 H1080" stroke={C} strokeWidth={2} markerEnd="url(#mnai-arrow)" />

                {/* AI 서버 */}
                <Box x={870} y={300} w={310} h={140} title="AI 서버" />
                <Node x={886} y={350} w={135} h={60} label="모델 번들" sub="해시 고정" tone="brand" />
                <Node x={1031} y={350} w={135} h={60} label="기여도 계산" />
                <path d="M1021 380 H1029" stroke={C} strokeWidth={2} markerEnd="url(#mnai-arrow)" />

                {/* 데이터 · 보안 계층 */}
                <rect x={220} y={490} width={960} height={100} rx={16} fill={SOFT} />
                <text x={236} y={514} fontSize={12} fontWeight={700} fill={C} letterSpacing="0.08em">
                    데이터 · 보안
                </text>
                {store.map((s, i) => {
                    const x = 236 + i * 236;
                    return (
                        <g key={s.label}>
                            <rect x={x} y={526} width={220} height={50} rx={10} fill="#fff" />
                            <image href={s.icon} x={x + 12} y={537} width={28} height={28} />
                            <text x={x + 50} y={548} fontSize={14} fontWeight={700} fill={INK}>
                                {s.label}
                            </text>
                            <text x={x + 50} y={566} fontSize={11.5} fill={MUTED}>
                                {s.sub}
                            </text>
                        </g>
                    );
                })}

                {/* 흐름 선은 상자 위에 그려야 화살촉이 가려지지 않는다 */}
                <Flow d="M104 200 H238" />
                <Flow d="M104 360 H238" />
                <Flow d="M430 200 H508" />
                <Flow d="M430 360 H508" />
                <Flow d="M830 200 H868" />
                <Flow d="M830 245 H852 V370 H868" />
                <Flow d="M670 440 V488" />
                <Flow d="M1025 440 V488" />
            </svg>
        </div>
    );
}
