import tw from "tailwind-styled-components";

// 노션 공개 페이지처럼 가운데 720px 읽기 컬럼
export const Container = tw.div`w-full flex justify-center px-10 m:px-4 text-(--text) pt-16 pb-24 m:pt-10`
export const ContentWrap = tw.div`w-full max-w-[720px] min-w-0 min-h-screen`
