import { ReactNode } from "react";

/** 포트폴리오 페이지의 큰 섹션 제목 — 노션 실측: 42px/700, 줄간 48px, 자간 -1.5px, 가운데. */
export function SectionTitle({ children, center = true, className = "" }: { children: ReactNode; center?: boolean; className?: string }) {
    return (
        <h2
            className={`pb-8 text-[2.625rem] font-bold leading-[3rem] tracking-[-0.09375rem] text-black/95 break-keep m:pb-6 m:text-[1.9rem] m:leading-tight ${
                center ? "text-center" : "text-left"
            } ${className}`}
        >
            {children}
        </h2>
    );
}
