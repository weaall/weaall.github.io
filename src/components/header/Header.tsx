"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * 상단 헤더 — 노션 헤더 실측값을 따른다.
 *  - 높이 64px, 흰 배경, 스크롤하면 1px 아래선
 *  - 왼쪽 메뉴: 14px/500, 좌우 12px 여백, 높이 44px, 8px 라운드, 올리면 옅은 회색
 *  - 가운데 로고, 오른쪽 보조 링크 + 작은 파란 버튼(높이 28px)
 *  - "포트폴리오"는 노션처럼 화면 폭 메가 메뉴로 펼친다
 */

const PRODUCTS = [
    { t: "PROVE Lite", d: "자가 설문 심리지표 평가", href: "/portfolio/provelite" },
    { t: "Minds. NAVI", d: "정신건강 분석평가 의료기기", href: "/portfolio/mindsnavi" },
    { t: "Minds. NAVI AI", d: "클라우드형 AI 판정 SaMD", href: "/portfolio/mnai" },
    { t: "CHEEU. Forest N", d: "폐쇄망 설치형 VR 훈련 SaMD", href: "/portfolio/cheeu" },
];

const PERSONAL = [{ t: "QUGO", d: "직무스트레스 평가 온라인 문진", href: "/portfolio/qugo" }];

const FIELDS = [
    { t: "의료기기 사이버보안", href: "/portfolio/medsec" },
    { t: "전체 포트폴리오", href: "/portfolio" },
];

const RESOURCES = [
    { t: "기술 글", href: "/post" },
    { t: "개발 기록", href: "/dev" },
    { t: "알고리즘 연습", href: "/prac" },
];

const NAV = [
    { t: "글", href: "/post" },
    { t: "개발 기록", href: "/dev" },
    { t: "소개", href: "/me" },
];

const navItem = "flex h-11 items-center rounded-lg px-3 text-[14px] font-medium text-black/95 transition-colors hover:bg-black/[0.04]";

function MegaMenu() {
    return (
        <div className="absolute left-0 top-full w-full border-b border-[#e9e9e7] bg-white shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)]">
            <div className="mx-auto grid max-w-[1080px] grid-cols-[2fr_1fr_1fr] gap-10 px-6 pb-10 pt-6">
                <div>
                    <p className="px-3 pb-2 text-[13px] font-medium text-gray-400">회사 제품</p>
                    <div className="grid grid-cols-2 gap-1">
                        {PRODUCTS.map((p) => (
                            <a key={p.href} href={p.href} className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-black/[0.04]">
                                <span className="text-[20px] font-semibold tracking-[-0.02em] text-black/95">{p.t}</span>
                                <span className="text-[13px] text-gray-500">{p.d}</span>
                            </a>
                        ))}
                    </div>
                </div>
                <div>
                    <p className="px-3 pb-2 text-[13px] font-medium text-gray-400">개인 프로젝트</p>
                    {PERSONAL.map((p) => (
                        <a key={p.href} href={p.href} className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-black/[0.04]">
                            <span className="text-[20px] font-semibold tracking-[-0.02em] text-black/95">{p.t}</span>
                            <span className="text-[13px] text-gray-500">{p.d}</span>
                        </a>
                    ))}
                    <p className="mt-6 px-3 pb-2 text-[13px] font-medium text-gray-400">전문 분야</p>
                    {FIELDS.map((f) => (
                        <a key={f.href} href={f.href} className="block rounded-lg px-3 py-2 text-[15px] font-medium text-black/90 hover:bg-black/[0.04]">
                            {f.t}
                        </a>
                    ))}
                </div>
                <div>
                    <p className="px-3 pb-2 text-[13px] font-medium text-gray-400">자료</p>
                    {RESOURCES.map((r) => (
                        <a key={r.href} href={r.href} className="block rounded-lg px-3 py-2 text-[15px] font-medium text-black/90 hover:bg-black/[0.04]">
                            {r.t}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Header() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        setMobileOpen(false);
        setMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    if (pathname.startsWith("/post") || pathname.startsWith("/newpage")) return null;

    // 메뉴와 버튼 사이를 지날 때 깜빡이지 않게 닫기를 살짝 늦춘다
    const open = () => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setMenuOpen(true);
    };
    const close = () => {
        closeTimer.current = setTimeout(() => setMenuOpen(false), 150);
    };

    return (
        <header
            className={`fixed left-0 top-0 z-50 w-full bg-white transition-shadow ${scrolled || menuOpen ? "shadow-[0_1px_0_0_#e9e9e7]" : ""}`}
            onMouseLeave={close}
        >
            <div className="relative grid h-16 grid-cols-[1fr_auto_1fr] items-center px-6 m:px-4">
                <nav className="flex items-center gap-0.5 m:hidden" aria-label="주 메뉴">
                    <button
                        className={`${navItem} gap-1 ${menuOpen ? "bg-black/[0.04]" : ""}`}
                        onMouseEnter={open}
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-expanded={menuOpen}
                    >
                        포트폴리오
                        <svg width="12" height="12" viewBox="0 0 12 12" className={`transition-transform ${menuOpen ? "rotate-180" : ""}`} aria-hidden>
                            <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    {NAV.map((n) => (
                        <a key={n.href} href={n.href} className={navItem} onMouseEnter={close}>
                            {n.t}
                        </a>
                    ))}
                </nav>

                <a href="/" className="col-start-2 flex h-10 w-10 items-center justify-center m:col-start-1 m:justify-self-start" aria-label="홈">
                    <img className="h-8 w-8" src="/assets/weaall-ui.png" alt="" />
                </a>

                <div className="col-start-3 flex items-center justify-end gap-1">
                    <a href="https://github.com/weaall" target="_blank" rel="noopener noreferrer" className={`${navItem} m:hidden`}>
                        GitHub
                    </a>
                    <a href="/portfolio" className="ml-2 flex h-7 items-center rounded-lg bg-[#0075de] px-3 text-[14px] font-medium text-white transition-colors hover:bg-[#005bab] m:ml-0 m:mr-1">
                        포트폴리오 보기
                    </a>
                    <button
                        className="hidden h-10 w-10 items-center justify-center rounded-lg hover:bg-black/[0.04] m:flex"
                        aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen((v) => !v)}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="m:hidden" onMouseEnter={open}>
                    <MegaMenu />
                </div>
            )}

            {mobileOpen && (
                <div className="hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-[#e9e9e7] bg-white px-4 pb-6 m:block">
                    {[
                        { k: "회사 제품", list: PRODUCTS },
                        { k: "개인 프로젝트", list: PERSONAL },
                    ].map((g) => (
                        <div key={g.k}>
                            <p className="px-3 pb-1 pt-3 text-[13px] font-medium text-gray-400">{g.k}</p>
                            {g.list.map((p) => (
                                <a key={p.href} href={p.href} className="block rounded-lg px-3 py-2.5 text-[17px] font-semibold text-black/95 active:bg-black/[0.04]">
                                    {p.t}
                                </a>
                            ))}
                        </div>
                    ))}
                    <p className="px-3 pb-1 pt-4 text-[13px] font-medium text-gray-400">더 보기</p>
                    {[...FIELDS, ...RESOURCES, { t: "소개", href: "/me" }, { t: "GitHub", href: "https://github.com/weaall" }].map((r) => (
                        <a key={r.t} href={r.href} className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-black/90 active:bg-black/[0.04]">
                            {r.t}
                        </a>
                    ))}
                    <a href="/portfolio" className="mt-4 flex h-11 items-center justify-center rounded-lg bg-[#0075de] text-[15px] font-medium text-white">
                        포트폴리오 보기
                    </a>
                </div>
            )}
        </header>
    );
}
