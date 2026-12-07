"use client";

import { usePathname } from "next/navigation";
import { InstagramLogo } from "../ui/icons/BrandLogos";

/** 노션 푸터 구조 — 왼쪽 로고·소셜, 오른쪽 링크 열, 맨 아래 저작권 줄 */
const COLUMNS = [
    {
        title: "포트폴리오",
        links: [
            { label: "PROVE Lite", href: "/portfolio/provelite" },
            { label: "Minds. NAVI", href: "/portfolio/mindsnavi" },
            { label: "Minds. NAVI AI", href: "/portfolio/mnai" },
            { label: "CHEEU. Forest N", href: "/portfolio/cheeu" },
            { label: "의료기기 사이버보안", href: "/portfolio/medsec" },
        ],
    },
    {
        title: "기록",
        links: [
            { label: "글", href: "/post" },
            { label: "개발 기록", href: "/dev" },
            { label: "연습장", href: "/prac" },
        ],
    },
    {
        title: "소개",
        links: [
            { label: "WeHub 소개", href: "/me" },
            { label: "GitHub", href: "https://github.com/weaall" },
        ],
    },
];

export default function Footer() {
    const pathname = usePathname();
    if (pathname.startsWith("/post")) return null;

    return (
        <footer className="w-full border-t border-[#e9e9e7] bg-white">
            <div className="mx-auto flex max-w-[1184px] justify-between gap-12 px-6 pb-16 pt-16 m:flex-col m:gap-10 m:px-4 m:pt-12">
                <div className="flex flex-col">
                    <a href="/" className="flex items-center gap-2">
                        <img className="h-8 w-8" src="/assets/weaall-ui.png" alt="" />
                        <span className="text-[1.5rem] font-semibold tracking-[-0.03em] text-[#191918]">WeHub</span>
                    </a>
                    <p className="mt-4 max-w-[16rem] break-keep text-[14px] leading-relaxed text-[#5f5e5b]">의료기기 SaMD의 설계 · 보안 · 인허가 기록</p>
                    <div className="mt-5 flex gap-1">
                        <a href="https://github.com/weaall" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg p-1.5 opacity-60 transition hover:bg-[#f1f1ef] hover:opacity-100">
                            <img className="h-5 w-5" src="/assets/footer/github.png" alt="" />
                        </a>
                        <a href="https://www.instagram.com/wea_all/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="h-8 w-8 rounded-lg p-1.5 opacity-60 transition hover:bg-[#f1f1ef] hover:opacity-100">
                            <InstagramLogo color="#000" />
                        </a>
                    </div>
                </div>

                <nav className="grid grid-cols-3 gap-x-16 gap-y-8 m:grid-cols-2 m:gap-x-8">
                    {COLUMNS.map((col) => (
                        <div key={col.title} className="flex flex-col gap-2.5">
                            <p className="mb-1 text-[14px] font-semibold text-[#191918]">{col.title}</p>
                            {col.links.map((l) => (
                                <a key={l.label} href={l.href} className="text-[14px] text-[#5f5e5b] transition-colors hover:text-[#191918]" {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                                    {l.label}
                                </a>
                            ))}
                        </div>
                    ))}
                </nav>
            </div>
            <div className="mx-auto max-w-[1184px] border-t border-[#f1f1ef] px-6 py-6 text-[13px] text-gray-400 m:px-4">© {new Date().getFullYear()} weaall · 제품 저작권은 각 제조사에 있습니다.</div>
        </footer>
    );
}
