import { ReactNode } from "react";

/**
 * 제품 상세 히어로 — 노션 제품 페이지(/product/docs) 실측값을 따른다.
 *  - 윗줄 라벨 16px → 제목 64px/700, 줄간 64px, 자간 -2px → 설명 20px/28px, 폭 500px
 *  - 버튼 48px 높이, 11px·20px 안쪽 여백, 8px 라운드, 16px/500
 *  - 오른쪽은 로고·그림, 아래는 협력 기관 로고 띠(노션의 고객사 띠)
 */

type Btn = { label: string; href: string; external?: boolean };

const btnBase = "inline-flex h-12 items-center rounded-lg px-5 text-base font-medium transition-opacity hover:opacity-85";

export function ProductHero({
    eyebrow,
    title,
    desc,
    color,
    soft,
    primary,
    secondary,
    visual,
    meta,
    extra,
    partners,
    screen,
}: {
    eyebrow: string;
    title: ReactNode;
    desc: ReactNode;
    /** 브랜드 색 — 라벨·주 버튼 */
    color: string;
    /** 보조 버튼 배경 */
    soft: string;
    primary: Btn;
    secondary?: Btn;
    visual: ReactNode;
    meta?: string;
    /** 설명 아래 추가 블록(숫자 등) */
    extra?: ReactNode;
    partners?: { label: string; logos: { src: string; alt: string; className?: string }[] };
    /** 히어로 아래 큰 제품 화면(노션 제품 페이지의 1024px 스크린샷 자리). phone 은 오른쪽 아래에 겹치는 모바일 화면 */
    screen?: { src: string; label: string; phone?: string };
}) {
    const link = (b: Btn) => (b.external ? { href: b.href, target: "_blank", rel: "noopener noreferrer" } : { href: b.href });
    return (
        <header className="flex w-full flex-col">
            <div className="flex w-full items-center gap-12 m:flex-col-reverse m:gap-8">
                <div className="flex w-[54%] flex-col m:w-full m:items-center m:text-center">
                    <p className="text-base font-semibold" style={{ color }}>
                        {eyebrow}
                    </p>
                    <h1 className="mt-3 break-keep text-[4rem] font-bold leading-[1.05] tracking-[-0.033em] text-black/95 m:text-[2.5rem]">{title}</h1>
                    <div className="mt-5 max-w-[560px] break-keep text-[1.25rem] leading-[1.4] text-black/90 m:text-[1.0625rem]">{desc}</div>
                    <div className="mt-8 flex flex-wrap gap-3 m:justify-center">
                        <a className={`${btnBase} text-white`} style={{ background: color }} {...link(primary)}>
                            {primary.label}
                        </a>
                        {secondary && (
                            <a className={btnBase} style={{ background: soft, color }} {...link(secondary)}>
                                {secondary.label}
                            </a>
                        )}
                    </div>
                    {extra}
                    {meta && <p className="mt-6 break-keep text-[13px] text-gray-400">{meta}</p>}
                </div>
                <div className={`flex flex-1 items-center justify-center self-stretch m:w-full ${screen ? "p-4 m:p-0" : "min-h-[20rem] rounded-xl bg-[#f6f5f4] p-10 m:min-h-0 m:p-8"}`}>
                    {visual}
                </div>
            </div>

            {screen && (
                <div className="relative mt-16 m:mt-10">
                    <div className="overflow-hidden rounded-xl border border-[#e9e9e7] bg-white shadow-[0_24px_64px_-24px_rgba(0,0,0,0.22)]">
                        <div className="flex items-center gap-1.5 border-b border-[#efefed] bg-[#fbfbfa] px-4 py-2.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                            <span className="ml-3 truncate text-[12px] text-gray-400">{screen.label}</span>
                        </div>
                        <img className="block w-full" src={screen.src} alt={screen.label} />
                    </div>
                    {screen.phone && (
                        <div className="absolute -bottom-10 right-8 w-[17%] overflow-hidden rounded-[1.5rem] border-[6px] border-[#1c1c1e] bg-white shadow-[0_24px_48px_-16px_rgba(0,0,0,0.35)] m:-bottom-6 m:right-3 m:w-[26%] m:rounded-xl m:border-[3px]">
                            <img className="block w-full" src={screen.phone} alt="" />
                        </div>
                    )}
                </div>
            )}

            {partners && (
                <div className="mt-20 flex flex-col items-center m:mt-14">
                    <p className="text-[14px] text-gray-500">{partners.label}</p>
                    <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 m:gap-x-8">
                        {partners.logos.map((l) => (
                            <li key={l.alt} className="flex h-12 items-center">
                                <img className={`w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 ${l.className ?? "max-h-9"}`} src={l.src} alt={l.alt} />
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
