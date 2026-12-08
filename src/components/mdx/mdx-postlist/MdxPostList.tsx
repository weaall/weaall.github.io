"use client";

import { useMemo, useState } from "react";
import * as tw from "./MdxPostList.styles";
import { PostData } from "@/types/PostData";
import { PageIcon } from "@/app/(pages)/newpage/lib/pageIcon";
import { tagColor } from "@/components/mdx/notionTag";

interface PostListProps {
    latestPosts: PostData[];
    collapsed: boolean;
}

const hasCover = (url?: string) => !!url && url !== "none";
const hasText = (s?: string) => !!s && s !== "none";
const meta = (p: PostData) => [p.mins && `${p.mins}분`, p.date].filter(Boolean).join(" · ");

// 썸네일: 커버 이미지를 판 전체에 채우고, 글 아이콘(없으면 사이트 로고)을 좌하단에 둔다.
// 커버가 없으면 카테고리 색 판에 제목을 적는다.
function Thumb({ post, showTitle = true }: { post: PostData; showTitle?: boolean }) {
    return (
        <div className="relative aspect-video w-full overflow-hidden" style={{ background: tagColor(post.label || "").bg }}>
            {hasCover(post.imageUrl) ? (
                // 그림은 꽉 채우지 않고 색 판 위에 띄워 우하단으로 잘리게 둔다(좌하단은 아이콘 자리)
                <img
                    src={post.imageUrl}
                    alt=""
                    loading="lazy"
                    className="absolute left-[20%] top-[12%] h-[100%] w-[86%] rounded-[8px] border border-black/10 bg-white object-cover object-left-top shadow-[0_4px_16px_-6px_rgba(0,0,0,0.15)]"
                />
            ) : (
                showTitle && <p className="absolute left-[6%] right-[6%] top-[9%] line-clamp-3 break-keep text-[18px] font-bold leading-[1.3] text-[#191918]">{post.title}</p>
            )}
            <span className="absolute bottom-[7%] left-[5%] flex h-9 w-9 items-center justify-center overflow-hidden rounded-[8px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12)]">
                {post.icon ? <PageIcon icon={post.icon} size={26} /> : <img src="/assets/weaall-ui.png" alt="" className="h-6 w-6" />}
            </span>
        </div>
    );
}

// 최신 글: 좌측 글 소개 + 우측 썸네일
function Featured({ post }: { post: PostData }) {
    return (
        <a href={post.postUrl} className="grid grid-cols-2 overflow-hidden rounded-[12px] border border-black/10 transition-colors hover:border-black/20 m:grid-cols-1">
            <div className="flex flex-col items-center justify-center bg-[#f6f5f4] px-12 py-14 text-center m:order-last m:px-6 m:py-8">
                <span className="text-[14px] tabular-nums text-black/50">{meta(post)}</span>
                <h3 className="mt-3 break-keep text-[32px] font-bold leading-[40px] tracking-[-0.02em] text-black/95 m:text-[24px] m:leading-[30px]">{post.title}</h3>
                {hasText(post.subTitle) && <p className="mt-3 break-keep text-[16px] leading-[24px] text-black/60">{post.subTitle}</p>}
            </div>
            <div className="flex items-center">
                <Thumb post={post} showTitle={false} />
            </div>
        </a>
    );
}

function Card({ post }: { post: PostData }) {
    return (
        <a href={post.postUrl} className="flex flex-col overflow-hidden rounded-[12px] border border-black/10 bg-white transition-colors hover:border-black/20">
            <div className="border-b border-black/10">
                <Thumb post={post} />
            </div>
            <h3 className="mx-5 mt-5 line-clamp-3 break-keep text-[22px] font-bold leading-[28px] text-black/95">{post.title}</h3>
            <span className="mx-5 mb-5 mt-4 text-[14px] tabular-nums text-black/50">{meta(post)}</span>
        </a>
    );
}

const H2 = "text-[54px] font-bold leading-[56px] tracking-[-0.035em] text-black/95 m:text-[34px] m:leading-[40px]";

export default function MdxPostList({ latestPosts, collapsed }: PostListProps) {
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
    const featured = sorted[0];
    // 최신 글은 위에 따로 두므로 전체 보기에서는 뺀다
    const visible = activeCat ? sorted.filter((p) => p.label === activeCat) : sorted.slice(1);

    return (
        <tw.Container className={`${collapsed ? "pl-[50px]" : "pl-[260px]"} m:pl-0!`} style={{ transition: "padding-left 0.2s" }}>
            <div className="mx-auto w-full max-w-[1180px] px-10 pb-24 pt-10 m:px-4 m:pt-6">
                <header className="mx-auto max-w-[560px] text-center">
                    <h1 className="text-[64px] font-bold leading-[72px] tracking-[-0.04em] text-black/95 m:text-[40px] m:leading-[48px]">게시물</h1>
                    <p className="mt-3 break-keep text-[18px] leading-[28px] text-black/80">개발하며 정리한 기록과 생각을 담은 글 모음입니다.</p>
                </header>

                {featured && (
                    <section className="mt-16">
                        <h2 className={`${H2} mb-6`}>최신 글</h2>
                        <Featured post={featured} />
                    </section>
                )}

                <section className="mt-20">
                    <div className="mb-6 flex items-end justify-between gap-4 m:flex-col m:items-start">
                        <h2 className={H2}>모든 글</h2>
                        <div className="flex items-center gap-3">
                            {activeCat && (
                                <button type="button" onClick={() => setActiveCat(null)} className="text-[14px] text-black/50 hover:text-black/80">
                                    초기화
                                </button>
                            )}
                            <select
                                value={activeCat ?? ""}
                                onChange={(e) => setActiveCat(e.target.value || null)}
                                aria-label="카테고리"
                                className="h-9 cursor-pointer rounded-full bg-black/[0.05] px-4 text-[14px] text-black/80 outline-none hover:bg-black/[0.08]"
                            >
                                <option value="">카테고리 전체</option>
                                {categories.map(([cat, count]) => (
                                    <option key={cat} value={cat}>
                                        {cat} ({count})
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-x-5 gap-y-8 m:grid-cols-1">
                        {visible.map((post) => (
                            <Card key={post.slug} post={post} />
                        ))}
                    </div>
                </section>
            </div>
        </tw.Container>
    );
}
