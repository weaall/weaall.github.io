import { MetadataRoute } from "next"
import getPostsData from "@/components/mdx/getMdx"
import { dateTime, portfolioPages, siteConfig } from "@/utils/seo"

export const dynamic = "force-static"

// MDX 콘텐츠가 있는 섹션들 (posts/<dir> → /<dir>/<slug>)
const CONTENT_DIRS = ["post", "dev", "prac"] as const

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = (await Promise.all(CONTENT_DIRS.map((dir) => getPostsData(dir)))).flat()
    // 목록 · 홈의 수정일은 가장 최근 글 날짜로 둔다. 빌드 날짜를 쓰면 매번 바뀐 것처럼 보인다.
    const latest = posts.map((p) => p.date).sort().at(-1) ?? "2026.01.01"

    const routes: MetadataRoute.Sitemap = ([
        { url: siteConfig.url, priority: 1, changeFrequency: "weekly" as const },
        { url: `${siteConfig.url}/portfolio`, priority: 0.9, changeFrequency: "monthly" as const },
        { url: `${siteConfig.url}/me`, priority: 0.8, changeFrequency: "monthly" as const },
        ...Object.values(portfolioPages).map((p) => ({ url: `${siteConfig.url}${p.path}`, priority: 0.8, changeFrequency: "monthly" as const })),
        ...CONTENT_DIRS.map((dir) => ({ url: `${siteConfig.url}/${dir}`, priority: 0.5, changeFrequency: "weekly" as const })),
    ] satisfies MetadataRoute.Sitemap).map((r) => ({ ...r, lastModified: dateTime(latest) }))

    const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
        url: `${siteConfig.url}${p.postUrl}`,
        lastModified: dateTime(p.date),
        changeFrequency: "yearly",
        priority: p.postUrl.startsWith("/post/") ? 0.7 : 0.4,
    }))

    return [...routes, ...postEntries]
}
