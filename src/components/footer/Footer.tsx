"use client";

import { usePathname } from "next/navigation";
import { InstagramLogo } from "../ui/icons/BrandLogos";

/** 노션 푸터 구조 — 왼쪽 로고·소셜, 오른쪽 링크 열, 맨 아래 저작권 줄 */
const COLUMNS = [
    {
        title: "회사 제품",
        links: [
            { label: "PROVE Lite", href: "/portfolio/provelite" },
            { label: "Minds. NAVI", href: "/portfolio/mindsnavi" },
            { label: "Minds. NAVI AI", href: "/portfolio/mnai" },
            { label: "CHEEU. Forest N", href: "/portfolio/cheeu" },
            { label: "의료기기 사이버보안", href: "/portfolio/medsec" },
        ],
    },
    {
        title: "개인 프로젝트",
        links: [{ label: "QUGO", href: "/portfolio/qugo" }],
    },
    {
        title: "기록",
        links: [
            { label: "글", href: "/post" },
        ],
    },
    {
        title: "소개",
        links: [
            { label: "Me", href: "/me" },
            { label: "GitHub", href: "https://github.com/weaall" },
        ],
    },
];

const GITHUB_ICON = (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
);

const SOCIALS = [
    { label: "GitHub", handle: "@weaall", href: "https://github.com/weaall", icon: GITHUB_ICON },
    { label: "Instagram", handle: "@wea_all", href: "https://www.instagram.com/wea_all/", icon: <InstagramLogo color="currentColor" width="20" height="20" /> },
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
                    <p className="mt-4 max-w-[19rem] break-keep text-[15px] leading-[1.6] text-black/60">
                        디지털의료기기 소프트웨어를 설계부터 인허가까지 만들며 배운 것을 기록합니다.
                    </p>
                    {/* 소셜: 36px 버튼에 20px 아이콘 + 계정명 */}
                    <div className="mt-6 flex flex-col gap-1">
                        {SOCIALS.map((so) => (
                            <a
                                key={so.label}
                                href={so.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group -ml-2 flex w-fit items-center gap-2.5 rounded-lg py-1.5 pl-2 pr-3 text-[14px] text-black/60 transition-colors hover:bg-[#f1f1ef] hover:text-black/90"
                            >
                                <span className="flex h-5 w-5 items-center justify-center">{so.icon}</span>
                                <span className="font-medium">{so.label}</span>
                                <span className="text-black/40">{so.handle}</span>
                            </a>
                        ))}
                    </div>
                </div>

                <nav className="grid grid-cols-4 gap-x-14 gap-y-8 m:grid-cols-2 m:gap-x-8">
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
