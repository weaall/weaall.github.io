import { Metadata } from "next";
import { getPostsSearchIndex } from "@/components/mdx/getMdx";
import SearchLayout from "./SearchLayout";
import { getBaseMetadata } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata({
    title: "검색",
    description: "게시물을 제목·본문·카테고리·태그로 검색합니다.",
    path: "/search",
});
// 검색 결과 페이지는 색인하지 않고 링크만 따라가게 한다
metadata.robots = { index: false, follow: true };

export default async function Page() {
    const postsData = await getPostsSearchIndex("post");
    return <SearchLayout postsData={postsData} />;
}
