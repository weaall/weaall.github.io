// 노션 태그(선택 속성) 색상 팔레트. 같은 이름은 항상 같은 색이 되도록 문자열 해시로 고른다.
const TAG_COLORS = [
    { bg: "#f1f0ef", fg: "#32302c" }, // default
    { bg: "#e3e2e0", fg: "#32302c" }, // gray
    { bg: "#eee0da", fg: "#442a1e" }, // brown
    { bg: "#fadec9", fg: "#49290e" }, // orange
    { bg: "#fdecc8", fg: "#402c1b" }, // yellow
    { bg: "#dbeddb", fg: "#1c3829" }, // green
    { bg: "#d3e5ef", fg: "#183347" }, // blue
    { bg: "#e8deee", fg: "#412454" }, // purple
    { bg: "#f5e0e9", fg: "#4c2337" }, // pink
    { bg: "#ffe2dd", fg: "#5d1715" }, // red
];

export function tagColor(name: string) {
    let h = 0;
    for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return TAG_COLORS[h % TAG_COLORS.length];
}

export const cleanTags = (tags?: string[]) => (tags || []).filter((t) => t && t !== "default-tag");

export function NotionTag({ name, href }: { name: string; href?: string }) {
    const { bg, fg } = tagColor(name);
    const cls = "inline-flex h-5 max-w-full items-center truncate rounded-[3px] px-1.5 text-[12px] leading-5 whitespace-nowrap";
    return href ? (
        <a href={href} className={`${cls} hover:opacity-80`} style={{ background: bg, color: fg }}>
            {name}
        </a>
    ) : (
        <span className={cls} style={{ background: bg, color: fg }}>
            {name}
        </span>
    );
}
