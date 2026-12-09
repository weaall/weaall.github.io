import getPostsData from "@/components/mdx/getMdx";
import NewPageLayout from "./NewPageLayout";
import { Metadata } from "next";

export const metadata: Metadata = { title: "새 글", robots: { index: false, follow: false } };

export default async function Page() {
    const postsData = await getPostsData("post");
    
    return <NewPageLayout postsData={postsData} />;
}