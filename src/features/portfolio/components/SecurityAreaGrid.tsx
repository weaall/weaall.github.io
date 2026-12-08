export type SecurityArea = { code: string; name: string; total: number; na: number; keys: string[] };

/** KS X IEC 62443-4-2 영역별 적용 현황 — 영역마다 적용 수 / 전체, 막대, 핵심 구현 */
export function SecurityAreaGrid({ color, areas }: { color: string; areas: SecurityArea[] }) {
    return (
        <div className="grid grid-cols-3 gap-4 m:grid-cols-1">
            {areas.map((a) => (
                <div key={a.code} className="flex flex-col gap-3 rounded-xl border border-[#ededeb] p-5">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="rounded-md px-2 py-0.5 text-[12px] font-bold text-white" style={{ background: color }}>
                                {a.code}
                            </span>
                            <span className="text-[15px] font-bold text-[#191918]">{a.name}</span>
                        </div>
                        <span className="text-[13px] font-semibold" style={{ color }}>
                            {a.total - a.na} / {a.total}
                        </span>
                    </div>
                    <div className="flex gap-1">
                        {Array.from({ length: a.total }, (_, i) => (
                            <span key={i} className="h-2 flex-1 rounded-full" style={{ background: i < a.total - a.na ? color : "#e9e9e7" }} />
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {a.keys.map((k) => (
                            <span key={k} className="rounded-full bg-[#f4f4f2] px-2.5 py-1 text-[12px] text-[#37352f]">
                                {k}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
