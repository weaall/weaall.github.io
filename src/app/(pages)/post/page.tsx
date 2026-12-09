import { Metadata } from "next";
import getPostsData from "@/components/mdx/getMdx";
import PostListLayout from "./PostListLayout";
import { getBaseMetadata } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata({
    title: "게시물",
    description: "인프라 · 보안 · 백엔드 · 프론트엔드 작업에서 부딪힌 문제와 풀어 간 과정을 차근차근 적어 둔 기술 글이에요.",
    path: "/post",
});

export default async function Page() {
    const postsData = await getPostsData("post");
    
    return <PostListLayout postsData={postsData} />;
}