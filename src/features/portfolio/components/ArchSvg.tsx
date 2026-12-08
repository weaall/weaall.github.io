"use client";

import { createContext, ReactNode, useContext } from "react";

/**
 * 손으로 그리는 아키텍처 SVG 의 공용 조각.
 *
 * ArchSvg 가 색과 id 를 넘겨 주면 Node · Box · Flow 가 같은 색 · 같은 화살촉을 쓴다.
 * 한 페이지에 그림이 여럿이어도 id 가 달라 화살촉 · 애니메이션이 섞이지 않는다.
 * 흐르는 점선은 CSS 로만 돌리고, 동작 줄이기 설정이면 멈춘다.
 */

export const LINE = "#e3e8ec";
export const INK = "#191918";
export const MUTED = "#787774";

const Ctx = createContext({ id: "arch", color: "#1d6f8f", soft: "#eef5f8" });
export const useArch = () => useContext(Ctx);

export function ArchSvg({ id, color, soft, width, height, label, minW = 900, children }: { id: string; color: string; soft: string; width: number; height: number; label: string; minW?: number; children: ReactNode }) {
    return (
        <div className="w-full overflow-x-auto">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" style={{ minWidth: minW }} role="img" aria-label={label}>
                <defs>
                    <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto-start-reverse">
                        <path d="M0 0 L10 5 L0 10 z" fill={color} />
                    </marker>
                    <style>{`.${id}-flow{stroke-dasharray:4 14;animation:${id}-flow 1.1s linear infinite}@keyframes ${id}-flow{to{stroke-dashoffset:-36}}@media (prefers-reduced-motion:reduce){.${id}-flow{animation:none;opacity:0}}`}</style>
                </defs>
                <Ctx.Provider value={{ id, color, soft }}>{children}</Ctx.Provider>
            </svg>
        </div>
    );
}

export function Node({ x, y, w, h, label, sub, tone = "plain" }: { x: number; y: number; w: number; h: number; label: string; sub?: string; tone?: "plain" | "soft" | "brand" }) {
    const { color, soft } = useArch();
    const fill = tone === "brand" ? color : tone === "soft" ? soft : "#fff";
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

export function Box({ x, y, w, h, title, caption, logo }: { x: number; y: number; w: number; h: number; title: string; caption?: string; logo?: string }) {
    const { color } = useArch();
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={16} fill="#fbfcfd" stroke={LINE} strokeWidth={1.5} />
            {logo ? <image href={logo} x={x + 18} y={y + 18} width={18} height={18} /> : <circle cx={x + 26} cy={y + 27} r={5} fill={color} />}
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

/** 흐르는 점선 화살표. 상자 위에 그려야 화살촉이 가려지지 않으니 그림 맨 끝에 둔다. */
export function Flow({ d }: { d: string }) {
    const { id, color } = useArch();
    return (
        <g>
            <path d={d} fill="none" stroke="#c9d6dd" strokeWidth={2} markerEnd={`url(#${id}-arrow)`} />
            <path d={d} fill="none" stroke={color} strokeWidth={2} className={`${id}-flow`} />
        </g>
    );
}

/** 상자 안 짧은 실선 화살표 */
export function Arrow({ d, dashed }: { d: string; dashed?: boolean }) {
    const { id, color } = useArch();
    return <path d={d} fill="none" stroke={color} strokeWidth={2} strokeDasharray={dashed ? "3 3" : undefined} markerEnd={`url(#${id}-arrow)`} />;
}

/** 아이콘 + 두 줄 라벨이 든 작은 흰 칩 */
export function Chip({ x, y, w, icon, label, sub }: { x: number; y: number; w: number; icon: string; label: string; sub: string }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={50} rx={10} fill="#fff" />
            <image href={icon} x={x + 12} y={y + 11} width={28} height={28} />
            <text x={x + 50} y={y + 22} fontSize={14} fontWeight={700} fill={INK}>
                {label}
            </text>
            <text x={x + 50} y={y + 40} fontSize={11.5} fill={MUTED}>
                {sub}
            </text>
        </g>
    );
}

/** 사람 · 기관 같은 바깥 주체 — 아이콘 아래 이름 두 줄 */
export function Actor({ cx, cy, icon, label, sub, size = 40 }: { cx: number; cy: number; icon: string; label: string; sub?: string; size?: number }) {
    return (
        <g>
            <image href={icon} x={cx - size / 2} y={cy - size / 2} width={size} height={size} />
            <text x={cx} y={cy + size / 2 + 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={INK}>
                {label}
            </text>
            {sub && (
                <text x={cx} y={cy + size / 2 + 37} textAnchor="middle" fontSize={12} fill={MUTED}>
                    {sub}
                </text>
            )}
        </g>
    );
}

/** 바닥 띠 — 데이터 · 외부 연동처럼 가로로 늘어선 칩을 담는다 */
export function Band({ x, y, w, h, title }: { x: number; y: number; w: number; h: number; title: string }) {
    const { color, soft } = useArch();
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={16} fill={soft} />
            <text x={x + 16} y={y + 24} fontSize={12} fontWeight={700} fill={color} letterSpacing="0.08em">
                {title}
            </text>
        </g>
    );
}
