import getPostsData from "@/components/mdx/getMdx"
import { portfolioPages, siteConfig } from "@/utils/seo"

export const dynamic = "force-static"

// AI 검색 · 답변 엔진이 사이트 구조를 한 번에 읽도록 하는 llms.txt (https://llmstxt.org)
export async function GET() {
    const [post, dev, prac] = await Promise.all(["post", "dev", "prac"].map((dir) => getPostsData(dir)))
    const byDate = <T extends { date: string }>(a: T[]) => [...a].sort((x, y) => y.date.localeCompare(x.date))
    const link = (title: string, path: string, desc?: string) => `- [${title}](${siteConfig.url}${path})${desc ? `: ${desc}` : ""}`

    const body = [
        `# ${siteConfig.title}`,
        "",
        `> ${siteConfig.description}`,
        "",
        `운영자: ${siteConfig.author} (${siteConfig.github}). 모든 글은 한국어다.`,
        "",
        "## 포트폴리오",
        "",
        link("포트폴리오 목록", "/portfolio"),
        ...Object.values(portfolioPages).map((p) => link(p.title, p.path, p.description)),
        link("소개 · 경력", "/me"),
        "",
        "## 기술 글",
        "",
        ...byDate(post).map((p) => link(p.title, p.postUrl, p.subTitle)),
        "",
        "## Optional",
        "",
        ...byDate([...dev, ...prac]).map((p) => link(p.title, p.postUrl, p.subTitle)),
        "",
    ].join("\n")

    return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
