import { ReactNode } from "react";

/**
 * 노션 제품 페이지의 "글 왼쪽 · 화면 오른쪽" 기능 줄.
 *  - 왼쪽: 색 라벨 14px → 제목 36px/700 → 설명 → 체크 항목
 *  - 오른쪽: 회색 카드(#f6f5f4, 12px) 안의 화면·다이어그램
 *  - reverse 로 좌우를 바꿔 섹션마다 리듬을 준다. 모바일은 위아래로 쌓는다.
 */
export function FeatureRow({
    label,
    title,
    desc,
    points,
    visual,
    color,
    reverse = false,
    below,
}: {
    label?: string;
    title: ReactNode;
    desc?: ReactNode;
    /** 한 일 묶음 — 묶음 제목과 짧은 항목들 */
    points: { title: string; items: string[] }[];
    visual: ReactNode;
    color: string;
    reverse?: boolean;
    /** 줄 아래 전체 폭으로 붙는 보조 블록 */
    below?: ReactNode;
}) {
    return (
        <div className="flex flex-col gap-8">
            <div className={`grid grid-cols-[5fr_7fr] items-start gap-14 m:grid-cols-1 m:gap-8 ${reverse ? "[&>*:first-child]:order-2 m:[&>*:first-child]:order-none" : ""}`}>
                <div className="flex flex-col">
                    {label && (
                        <p className="mb-2 text-[14px] font-semibold" style={{ color }}>
                            {label}
                        </p>
                    )}
                    <h2 className="break-keep text-[2.25rem] font-bold leading-[1.15] tracking-[-0.04em] text-black/95 m:text-[1.75rem]">{title}</h2>
                    {desc && <p className="mt-4 break-keep text-[17px] leading-[1.55] text-black/70">{desc}</p>}
                    {points.length > 0 && <div className="mt-6 flex flex-col divide-y divide-[#ecebe9] border-t border-[#ecebe9]">
                        {points.map((p) => (
                            <div key={p.title} className="py-4">
                                <h3 className="text-[16px] font-bold tracking-[-0.01em] text-black/95">{p.title}</h3>
                                <ul className="mt-2 flex flex-col gap-1.5">
                                    {p.items.map((it) => (
                                        <li key={it} className="flex gap-2 break-keep text-[15px] leading-[1.5] text-black/70">
                                            <svg className="mt-[3px] shrink-0" width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                                                <path d="M3.5 8.5l3 3 6-7" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            {it}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>}
                </div>
                <div className="overflow-hidden rounded-xl bg-[#f6f5f4] p-6 m:p-4">
                    <div className="overflow-hidden rounded-lg border border-[#e9e9e7] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.12)]">{visual}</div>
                </div>
            </div>
            {below}
        </div>
    );
}
