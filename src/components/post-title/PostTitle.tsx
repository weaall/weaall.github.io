import { PostFrontmatter } from "@/types/PostData";
import { PageIcon } from "@/app/(pages)/newpage/lib/pageIcon";
import { FolderIcon, CalendarIcon } from "@/components/ui/icons/PostMetaIcons";
import { NotionTag, cleanTags } from "@/components/mdx/notionTag";

// 노션 속성 행: 회색 라벨(아이콘+이름) | 값
function Row({ icon, name, children }: { icon: React.ReactNode; name: string; children: React.ReactNode }) {
    return (
        <div className="flex min-h-[34px] items-start gap-2 text-[14px]">
            <div className="flex w-[140px] shrink-0 items-center gap-1.5 py-[7px] text-black/50 m:w-[100px]">
                {icon}
                {name}
            </div>
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 py-[7px] text-black/95">{children}</div>
        </div>
    );
}

// 노션 페이지 헤더: 커버 → 아이콘(78) → 제목(40px) → 속성 행(카테고리·작성일·태그) → 구분선
export default function PostTitle({ frontmatter }: { frontmatter: PostFrontmatter }) {
    const hasCover = frontmatter.imageUrl && frontmatter.imageUrl !== "none";
    // 커버가 data URL(webp)이면 그대로, 아니면 기존처럼 상대경로
    const coverSrc = frontmatter.imageUrl?.startsWith("data:") ? frontmatter.imageUrl : `../../${frontmatter.imageUrl}`;
    const label = frontmatter.label && frontmatter.label !== "none" ? frontmatter.label : "";
    const date = frontmatter.date && frontmatter.date !== "none" ? frontmatter.date : "";
    const tags = cleanTags(frontmatter.tags);
    const subTitle = frontmatter.subTitle && frontmatter.subTitle !== "none" ? frontmatter.subTitle : "";

    return (
        <header className="mb-6 text-(--text)">
            {hasCover && (
                <div className="mb-0 h-[280px] w-full overflow-hidden rounded-[4px] bg-[#f9f9f8] m:h-[180px]">
                    <img alt={frontmatter.title} src={coverSrc} className="h-full w-full object-cover" />
                </div>
            )}
            {frontmatter.icon && (
                <div className={hasCover ? "relative z-[1] -mt-[39px] mb-2 ml-1" : "mb-2"}>
                    <PageIcon icon={frontmatter.icon} size={78} outline={!!hasCover} />
                </div>
            )}
            <h1
                className={`px-[2px] text-[40px] leading-[1.2] font-bold tracking-[-0.01em] text-black/95 m:text-[32px] ${
                    !frontmatter.icon && hasCover ? "mt-10" : "mt-2"
                }`}
            >
                {frontmatter.title}
            </h1>
            {subTitle && <p className="mt-2 px-[2px] text-[16px] leading-[1.6] text-black/60">{subTitle}</p>}

            {(label || date || tags.length > 0) && (
                <div className="mt-5 px-[2px]">
                    {label && (
                        <Row icon={<FolderIcon size={15} />} name="카테고리">
                            <NotionTag name={label} />
                        </Row>
                    )}
                    {date && (
                        <Row icon={<CalendarIcon size={15} />} name="작성일">
                            <span className="tabular-nums">{date}</span>
                        </Row>
                    )}
                    {tags.length > 0 && (
                        <Row icon={<span className="w-[15px] text-center font-medium">#</span>} name="태그">
                            {tags.map((t, i) => (
                                <NotionTag key={`${t}-${i}`} name={t} href={`/search?q=${encodeURIComponent(t)}`} />
                            ))}
                        </Row>
                    )}
                </div>
            )}
            <div className="mt-5 h-px w-full bg-[#ecebe9]" />
        </header>
    );
}
