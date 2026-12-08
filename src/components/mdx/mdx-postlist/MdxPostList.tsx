"use client";

import { useMemo, useState } from "react";
import * as tw from "./MdxPostList.styles";
import { PostData } from "@/types/PostData";
import { PageIcon } from "@/app/(pages)/newpage/lib/pageIcon";
import { NotionTag } from "@/components/mdx/notionTag";

interface PostListProps {
    latestPosts: PostData[];
    collapsed: boolean;
}

const hasCover = (url?: string) => !!url && url !== "none";
const hasText = (s?: string) => !!s && s !== "none";

// 섹션 머리: 홈과 같은 굵은 검정 상단 룰 + 번호 라벨
function SectionHead({ num, title, count }: { num: string; title: string; count?: number }) {
    return (
        <div className="mb-4 border-t-2 border-black pt-3">
            <div className="flex items-baseline gap-3">
                <span className="text-[13px] font-semibold tabular-nums text-black/50">{num}</span>
                <h2 className="text-[20px] font-semibold text-black/95">{title}</h2>
                {count !== undefined && <span className="text-[14px] tabular-nums text-black/50">{count}</span>}
            </div>
        </div>
    );
}

// 노션 갤러리 카드: 커버(없으면 아이콘) + 제목 + 카테고리 태그 + 날짜
function GalleryCard({ post }: { post: PostData }) {
    return (
        <a
            href={post.postUrl}
            className="group flex flex-col overflow-hidden rounded-[8px] border border-[#ecebe9] bg-white transition-colors hover:bg-[#f9f9f8]"
        >
            <div className="flex h-[150px] w-full items-center justify-center overflow-hidden border-b border-[#ecebe9] bg-[#f9f9f8] m:h-[170px]">
                {hasCover(post.imageUrl) ? (
                    <img src={post.imageUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
                ) : (
                    <PageIcon icon={post.icon || "📄"} size={48} />
                )}
            </div>
            <div className="flex flex-1 flex-col gap-2 p-3">
                <div className="flex items-start gap-1.5">
                    {post.icon && hasCover(post.imageUrl) && (
                        <span className="mt-[2px] shrink-0">
                            <PageIcon icon={post.icon} size={18} />
                        </span>
                    )}
                    <h3 className="line-clamp-2 text-[15px] leading-[1.4] font-semibold text-black/95">{post.title}</h3>
                </div>
                <div className="mt-auto flex items-center gap-2">
                    {hasText(post.label) && <NotionTag name={post.label} />}
                    <span className="ml-auto text-[12px] tabular-nums text-black/50">{post.date}</span>
                </div>
            </div>
        </a>
    );
}

// 노션 데이터베이스 리스트 행: 아이콘 · 제목(+부제목) · 카테고리 태그 · 날짜
function ListRow({ post }: { post: PostData }) {
    return (
        <li className="border-b border-[#ecebe9]">
            <a href={post.postUrl} className="-mx-2 flex items-center gap-3 rounded-[6px] px-2 py-2.5 transition-colors hover:bg-[#f9f9f8]">
                <span className="flex w-6 shrink-0 justify-center">
                    <PageIcon icon={post.icon || "📄"} size={20} />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] leading-[1.5] font-medium text-black/95">{post.title}</span>
                    {hasText(post.subTitle) && (
                        <span className="block truncate text-[13px] leading-[1.5] text-black/50">{post.subTitle}</span>
                    )}
                </span>
                {hasText(post.label) && (
                    <span className="max-w-[140px] shrink-0 m:hidden">
                        <NotionTag name={post.label} />
                    </span>
                )}
                <span className="w-[84px] shrink-0 text-right text-[13px] tabular-nums text-black/50 m:w-auto">{post.date}</span>
            </a>
        </li>
    );
}

export default function MdxPostList({ latestPosts, collapsed }: PostListProps) {
    // 최신순 정렬
    const sorted = useMemo(
        () => [...latestPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        [latestPosts],
    );

    // 카테고리 목록(개수 많은 순)
    const categories = useMemo(() => {
        const map = new Map<string, number>();
        sorted.forEach((p) => p.label && map.set(p.label, (map.get(p.label) || 0) + 1));
        return [...map.entries()].sort((a, b) => b[1] - a[1]);
    }, [sorted]);

    const [activeCat, setActiveCat] = useState<string | null>(null);
    const visible = activeCat ? sorted.filter((p) => p.label === activeCat) : sorted;
    const recent = sorted.slice(0, 3);

    // 노션 뷰 탭: 활성 탭은 검정 밑줄
    const tabCls = (active: boolean) =>
        `relative shrink-0 whitespace-nowrap py-2 text-[14px] transition-colors ${
            active
                ? "font-medium text-black/95 after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-black/90"
                : "text-black/50 hover:text-black/80"
        }`;

    return (
        <tw.Container className={`${collapsed ? "pl-[50px]" : "pl-[260px]"} m:pl-0!`} style={{ transition: "padding-left 0.2s" }}>
            <div className="mx-auto w-full max-w-[960px] px-10 pt-16 pb-24 m:px-4 m:pt-10">
                {/* 페이지 헤더 */}
                <header className="mb-12">
                    <PageIcon icon="📝" size={64} />
                    <h1 className="mt-3 text-[40px] leading-[1.2] font-bold tracking-[-0.01em] text-black/95 m:text-[32px]">게시물</h1>
                    <p className="mt-2 text-[16px] leading-[1.6] text-black/60">개발하며 정리한 기록과 생각을 담은 글 모음</p>
                </header>

                {/* 01 최근 글 — 갤러리 */}
                {recent.length > 0 && (
                    <section className="mb-14">
                        <SectionHead num="01" title="최근 글" />
                        <div className="grid grid-cols-3 gap-4 m:grid-cols-1">
                            {recent.map((post) => (
                                <GalleryCard key={post.slug} post={post} />
                            ))}
                        </div>
                    </section>
                )}

                {/* 02 모든 글 — 카테고리 탭 + 리스트 */}
                <section>
                    <SectionHead num="02" title="모든 글" count={visible.length} />
                    <div className="mb-2 flex gap-5 overflow-x-auto border-b border-[#ecebe9] [scrollbar-width:none]">
                        <button type="button" onClick={() => setActiveCat(null)} className={tabCls(activeCat === null)}>
                            전체 <span className="tabular-nums opacity-60">{sorted.length}</span>
                        </button>
                        {categories.map(([cat, count]) => (
                            <button key={cat} type="button" onClick={() => setActiveCat(cat)} className={tabCls(activeCat === cat)}>
                                {cat} <span className="tabular-nums opacity-60">{count}</span>
                            </button>
                        ))}
                    </div>
                    <ul>
                        {visible.map((post) => (
                            <ListRow key={post.slug} post={post} />
                        ))}
                    </ul>
                </section>
            </div>
        </tw.Container>
    );
}
