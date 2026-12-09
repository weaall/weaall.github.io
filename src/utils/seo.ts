import { Metadata } from "next"
import { PostFrontmatter } from "@/types/PostData"

export const siteConfig = {
    url: "https://weaall.github.io",
    title: "WeHub",
    /** 홈 · 공유 카드 제목. 탭 제목은 짧게 "WeHub"를 쓴다. */
    headline: "WeHub · 인프라와 보안까지 맡는 풀스택 개발자 위동현",
    // 카카오톡 · 슬랙 미리보기에서 두 줄 안팎으로 잘리므로 앞 문장에 핵심을 둔다
    description: "안녕하세요, 위동현이에요. 클라우드부터 인터넷 없는 폐쇄망까지 직접 구성하고, 의료기기 사이버보안을 시험성적서로 증명해 온 이야기를 모아 두었어요.",
    copyright: "weaall © All rights reserved.",
    since: 2023,
    googleAnalyticsId: "",
    author: "weaall",
    email: "weaall88@gmail.com",
    ogImage: "/assets/og/default.png",
    github: "https://github.com/weaall",
}

/** 사이트 운영자. JSON-LD 여러 곳에서 같은 @id로 참조한다. */
export const personJsonLd = {
    "@type": "Person",
    "@id": `${siteConfig.url}/me#person`,
    name: "위동현",
    alternateName: siteConfig.author,
    url: `${siteConfig.url}/me`,
    email: siteConfig.email,
    sameAs: [siteConfig.github],
    jobTitle: "Infrastructure · Backend · Security Engineer",
    knowsAbout: ["Kubernetes", "GitOps", "AWS", "Google Cloud", "Naver Cloud", "NestJS", "Next.js", "의료기기 사이버보안", "폐쇄망 배포"],
}

/** 모든 페이지에 들어가는 WebSite + Person 그래프 */
export const siteJsonLd = () =>
    JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": `${siteConfig.url}/#website`,
                url: siteConfig.url,
                name: siteConfig.title,
                description: siteConfig.description,
                inLanguage: "ko",
                author: { "@id": personJsonLd["@id"] },
                potentialAction: {
                    "@type": "SearchAction",
                    target: `${siteConfig.url}/search?q={query}`,
                    "query-input": "required name=query",
                },
            },
            personJsonLd,
        ],
    })

/** 포트폴리오 상세 페이지 메타. 각 페이지와 sitemap · llms.txt가 같이 쓴다. */
export const portfolioPages = {
    cheeu: { title: "CHEEU. Forest N", description: "인터넷이 없는 병원 노트북에서도 안전하게 돌아가는 VR 마음 훈련 의료기기예요. 설치부터 오프라인 업데이트, 암호화 백업까지 직접 만들어 품목허가를 받았어요.", path: "/portfolio/cheeu", image: "/assets/og/cheeu.png" },
    medsec: { title: "의료기기 사이버보안 및 인프라", description: "Minds. NAVI AI · CHEEU · 바라봄 CE의 보안을 설계하고 시험한 기록이에요. 보안 요구사항을 인프라 구조로 풀고, 시험성적서와 DGMP 문서까지 직접 작성했어요.", path: "/portfolio/medsec", image: "/assets/og/medsec.png" },
    mindsnavi: { title: "Minds. NAVI", description: "정신건강 분석평가 B2B2C 서비스예요. Google Cloud에서 운영하며 PDF 렌더러를 Cloud Run으로 나눴고, 2등급 품목허가를 받았어요.", path: "/portfolio/mindsnavi", image: "/assets/og/mindsnavi.png" },
    mnai: { title: "Minds. NAVI AI", description: "AI가 우울 판정을 돕는 클라우드형 의료기기예요. 네이버 클라우드 쿠버네티스 위에 GitOps · WAF · 런타임 탐지를 얹어 보안 요구사항을 구조로 풀었어요.", path: "/portfolio/mnai", image: "/assets/og/mnai.png" },
    provelite: { title: "PROVE Lite", description: "자가 설문으로 우울과 스트레스 상태를 살펴보는 프로그램이에요. AWS 서버리스로 옮겨 운영 비용을 줄였어요.", path: "/portfolio/provelite", image: "/assets/og/provelite.png" },
    qugo: { title: "QUGO", description: "구성원의 마음건강을 살피는 기업용 문진 플랫폼이에요. 20여 종 척도의 모바일 응답과 결과지, 기업 대시보드, 필드 암호화 · WAF까지 설계한 개인 프로젝트예요.", path: "/portfolio/qugo", image: "/assets/og/qugo.png" },
} satisfies Record<string, BaseMetadataInput>

// 프론트매터 날짜("2026.12.08")는 한국 날짜다. 서버 시간대에 따라 하루 밀리지 않게 KST로 고정한다.
export const dateTime = (date: string) => `${String(date).replace(/[.]/g, "-")}T00:00:00+09:00`
const abs = (path: string) => (path.startsWith("http") ? path : `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`)

interface BaseMetadataInput {
    /** 페이지 고유 제목 (루트 template이 " | WeHub"를 자동으로 붙인다) */
    title: string
    /** 없으면 사이트 기본 설명 사용 */
    description?: string
    /** 공유 카드 이미지(1200×630). 없으면 사이트 기본 카드 */
    image?: string
    /** canonical 경로 (예: "/portfolio/provelite"). 없으면 사이트 루트 */
    path?: string
}

export const getBaseMetadata = ({ title, description = siteConfig.description, path = "/", image = siteConfig.ogImage }: BaseMetadataInput): Metadata => {
    const url = abs(path)

    return {
        metadataBase: new URL(siteConfig.url),
        title,
        description,
        openGraph: {
            title,
            description,
            siteName: siteConfig.title,
            url,
            type: "website",
            images: [{ url: image, width: 1200, height: 630, alt: title }],
            locale: "ko_KR",
        },
        twitter: { card: "summary_large_image", title, description, images: [image] },
        alternates: {
            canonical: url,
        },
    }
}

export const getArticleMetadata = (postData: PostFrontmatter, url: string): Metadata => {
    const canonical = abs(url)
    const image = abs(postData.imageUrl || siteConfig.ogImage)

    return {
        metadataBase: new URL(siteConfig.url),
        title: postData.title,
        description: postData.subTitle,
        keywords: postData.tags.join(", "),
        openGraph: {
            title: postData.title,
            description: postData.subTitle,
            type: "article",
            siteName: siteConfig.title,
            url: canonical,
            publishedTime: dateTime(postData.date),
            authors: [`${siteConfig.url}/me`],
            tags: postData.tags,
            images: [{ url: image, alt: postData.title }],
            locale: "ko_KR",
        },
        twitter: { card: "summary_large_image", title: postData.title, description: postData.subTitle, images: [image] },
        alternates: {
            canonical,
        },
    }
}

export const JSONLD = (postData: PostFrontmatter, url: string) => {
    const canonical = abs(url)
    const image = abs(postData.imageUrl || siteConfig.ogImage)

    const jsonLD = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        author: personJsonLd,
        publisher: {
            "@type": "Organization",
            name: siteConfig.title,
            logo: {
                "@type": "ImageObject",
                url: abs("/assets/weaall-ui.png"),
            },
        },
        image,
        description: postData.subTitle,
        headline: postData.title,
        datePublished: dateTime(postData.date),
        dateModified: dateTime(postData.date),
        keywords: postData.tags?.join(", "),
        articleSection: postData.label,
        url: canonical,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        inLanguage: "ko",
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    }
    return JSON.stringify(jsonLD)
}
