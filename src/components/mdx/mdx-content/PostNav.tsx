import { PostData } from "@/types/PostData";
import { PageIcon } from "@/app/(pages)/newpage/lib/pageIcon";

// 글 하단 이전/다음 글 내비게이션 + 목록으로 돌아가기 (노션 링크 블록 스타일).
function NavLink({ post, dir }: { post: PostData; dir: "prev" | "next" }) {
    return (
        <a
            href={post.postUrl}
            className={`flex min-w-0 flex-col gap-1 rounded-[6px] px-3 py-3 transition-colors hover:bg-[#f9f9f8] ${dir === "next" ? "items-end text-right" : ""}`}
        >
            <span className="text-[12px] text-black/50">{dir === "prev" ? "← 이전 글" : "다음 글 →"}</span>
            <span className="flex max-w-full items-center gap-1.5 text-[15px] font-medium text-black/95">
                {post.icon && <PageIcon icon={post.icon} size={18} />}
                <span className="truncate underline decoration-black/20 underline-offset-[3px]">{post.title}</span>
            </span>
        </a>
    );
}

export default function PostNav({ postsData, slug }: { postsData: PostData[]; slug: string }) {
    const sorted = [...postsData].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const idx = sorted.findIndex((p) => p.slug === slug);
    if (idx === -1) return null;
    const newer = idx > 0 ? sorted[idx - 1] : null; // 더 최신 글
    const older = idx < sorted.length - 1 ? sorted[idx + 1] : null; // 더 이전 글

    return (
        <nav className="mt-16 border-t border-[#ecebe9] pt-6">
            <div className="grid grid-cols-2 gap-2 m:grid-cols-1">
                {older ? <NavLink post={older} dir="prev" /> : <span />}
                {newer ? <NavLink post={newer} dir="next" /> : <span />}
            </div>
            <div className="mt-8 flex justify-center">
                <a
                    href="/post"
                    className="inline-flex h-12 items-center rounded-[8px] bg-[#e6f3fe] px-5 text-[15px] font-medium text-[#005bab] transition-colors hover:bg-[#d8ebfc]"
                >
                    목록으로 돌아가기
                </a>
            </div>
        </nav>
    );
}
