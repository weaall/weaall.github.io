import type { MetadataRoute } from "next"

export const dynamic = "force-static"

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
            // 글 편집기와 로컬 전용 API는 색인하지 않는다
            disallow: ["/newpage", "/api/"],
        },
        sitemap: "https://weaall.github.io/sitemap.xml",
        host: "https://weaall.github.io",
    }
}
