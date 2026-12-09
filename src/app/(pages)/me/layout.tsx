import { Metadata } from "next";
import { getBaseMetadata } from "@/utils/seo";

export const metadata: Metadata = getBaseMetadata({
    title: "위동현 소개",
    description: "안녕하세요, 인프라와 보안까지 맡는 풀스택 개발자 위동현이에요. 어떤 일을 해 왔고 무엇을 잘하는지 한 페이지에 담았어요.",
    image: "/assets/og/me.png",
    path: "/me",
});

export default function MeLayout({ children }: { children: React.ReactNode }) {
    return children;
}
