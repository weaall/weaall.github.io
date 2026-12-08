// 라우트 전환 시 보이는 글 상세 스켈레톤 (App Router Suspense fallback)
// 실제 PostTitle(커버 있는 레이아웃)과 콘텐츠 폭(712)·여백(py-16)·커버(700×400·mb-8)·
// 아이콘(-bottom-5 left-2·56)·칩·제목(40px)·태그 위치를 맞춰, 로딩→렌더 시 튀지 않게 한다.
import DrawerSkeleton from "@/components/PostListDrawer/DrawerSkeleton";

const Bar = ({ className = "", style }: { className?: string; style?: React.CSSProperties }) => (
    <div className={`animate-pulse rounded bg-(--hover-bg) ${className}`} style={style} />
);

export default function Loading() {
    return (
        <div data-theme="light" className="relative flex min-h-screen w-full bg-(--page-bg)">
            {/* 드로워(열린 상태) 스켈레톤 */}
            <DrawerSkeleton />

            {/* 본문: MDXContent와 동일하게 720 컬럼 중앙 정렬 */}
            <div className="flex flex-1 justify-center px-10 pt-16 pb-24 m:px-4 m:pt-10">
                <div className="w-full max-w-[720px]">
                    {/* 커버(280) + 아이콘(78, 커버에 39px 겹침) — PostTitle과 동일 */}
                    <Bar className="h-[280px] w-full rounded-[4px] m:h-[180px]" />
                    <div className="relative -mt-[39px] mb-2 ml-1 h-[78px] w-[78px] rounded-[14px] bg-[#e3e2df] ring-4 ring-(--page-bg)" />
                    {/* 제목 (text-40) */}
                    <Bar className="mt-2 h-10 w-3/4" />
                    {/* 속성 행: 카테고리 · 작성일 · 태그 */}
                    <div className="mt-5 space-y-3">
                        {[24, 20, 32].map((w, i) => (
                            <div key={i} className="flex gap-2">
                                <Bar className="h-5 w-[140px] m:w-[100px]" />
                                <Bar className="h-5" style={{ width: `${w * 4}px` }} />
                            </div>
                        ))}
                    </div>
                    <div className="mt-5 h-px w-full bg-[#ecebe9]" />

                    {/* 본문 라인 */}
                    <div className="mt-10 space-y-3">
                        {["100%", "96%", "88%", "70%", "0", "92%", "98%", "60%", "0", "84%", "90%"].map((w, i) =>
                            w === "0" ? (
                                <div key={i} className="h-3" />
                            ) : (
                                <Bar key={i} className="h-4" style={{ width: w }} />
                            ),
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
