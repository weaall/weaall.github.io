import { Metadata } from "next";
import getPostsData from "@/components/mdx/getMdx";
import { getBaseMetadata } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata({
    title: "연습",
    description: "알고리즘과 언어를 연습하며 남긴 기록이에요.",
    path: "/prac",
});
import PracPostList from "@/components/PostListDrawer/PracPostList";

export default async function Page() {
    const postsData = await getPostsData("prac");

    return (
        <>
            <PracPostList posts={postsData} />
        </>
    );
}
