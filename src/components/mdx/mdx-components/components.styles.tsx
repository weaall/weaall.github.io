import tw from "tailwind-styled-components";

// 노션 블록 타이포: 제목은 위 여백을 크게(1.9em/1.4em/1em), 본문 16px/1.6
export const H1 = tw.h1`
  text-(--text-strong)
  px-[2px] pt-[3px] pb-[1px] mt-[1.9em] mb-[4px] leading-[1.3]
  text-[30px] font-bold tracking-[-0.01em] m:text-[26px]
  relative scroll-mt-20`;
export const H2 = tw.h2`
  text-(--text-strong)
  px-[2px] pt-[3px] pb-[1px] mt-[1.4em] mb-[2px] leading-[1.3]
  text-[24px] font-semibold m:text-[22px] scroll-mt-20`;
export const H3 = tw.h3`
  text-(--text-strong)
  px-[2px] pt-[3px] pb-[1px] mt-[1em] mb-[1px] leading-[1.3]
  text-[20px] font-semibold scroll-mt-20`;

export const H4 = tw.h4`px-[2px] py-[3px] mt-[0.6em] text-[16px] leading-[1.5] font-semibold text-(--text-strong)`;

export const P = tw.p`
  text-(--text)
  px-[2px] py-[3px] leading-[1.6]
  text-[16px] break-words`;

export const Span = tw.span`
  text-(--text)
  px-[2px] py-[3px] leading-[1.6]
  text-[16px]`;

// 노션 링크: 본문색 + 옅은 밑줄
export const A = tw.a`
  text-(--text) underline decoration-[rgba(55,53,47,0.4)] underline-offset-[3px]
  hover:decoration-(--text) transition-colors break-words`;

export const Hr = tw.hr`my-[13px] w-full h-px border-0 bg-[#ecebe9]`;

export const Pre = tw.pre`my-0`;

// 리스트: 에디터 블록과 픽셀 단위로 맞춤.
//  - ul: 마커 없애고 7px 원을 before로 직접 그림 (에디터 EditableUlBlockTag과 동일: left 13.5px / top 11px / 32px 들여쓰기)
//  - ol: native 숫자 마커 (본문색·중간굵기)
//  - 태스크리스트(- [ ])는 .task-list-item으로 구분해 점/들여쓰기 제외 (체크박스는 globals.css에서 스타일)
export const Ul = tw.ul`
  list-none pl-0 my-0
  [&>li:not(.task-list-item)]:relative
  [&>li:not(.task-list-item)]:pl-[32px]
  [&>li:not(.task-list-item)]:before:absolute
  [&>li:not(.task-list-item)]:before:left-[13px]
  [&>li:not(.task-list-item)]:before:top-[13px]
  [&>li:not(.task-list-item)]:before:h-[6px]
  [&>li:not(.task-list-item)]:before:w-[6px]
  [&>li:not(.task-list-item)]:before:rounded-full
  [&>li:not(.task-list-item)]:before:bg-(--text)
  [&>li:not(.task-list-item)]:before:content-['']
`;
export const Ol = tw.ol`list-decimal pl-[1.9em] my-0 marker:font-medium marker:text-(--text)`;
export const Li = tw.li`py-[3px] text-[16px] leading-[1.6] text-(--text)`;

// 노션식 코드블록(라이트): 연한 회색 배경 + 라운드 + 여유 패딩 + 미니 언어라벨.
// 구문 색은 .post-content .hljs 스코프(globals.css)의 라이트 팔레트가 담당.
export const CodeWrapC = tw.div`relative my-4 rounded-[10px] overflow-hidden border border-(--border) bg-[#f7f6f3] text-[14px] leading-relaxed`;
export const ClassWrap = tw.div`absolute top-0 right-0 z-10 px-3 py-2 select-none`;
export const ClassLabel = tw.span`text-[11px] font-mono lowercase text-(--text-muted)`;
export const CodeBoxC = tw.div`px-[22px] py-[16px]`;
export const Code = tw.code`block font-mono whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[13.5px]`;

export const Strong = tw.strong`font-bold`;

// 강조(*text*): 노션 인라인 코드 톤(붉은 글자 + 옅은 회색 배경)
export const Em = tw.em`not-italic font-mono text-[85%] px-[0.4em] py-[0.2em] rounded-[4px] bg-[rgba(135,131,120,0.15)] text-[#eb5757]`;

export const ImgWrap = tw.span`w-full my-2 flex flex-col`;
export const Img = tw.img`mx-auto max-w-full h-auto rounded-[4px]`;
export const ImgTitle = tw.span`w-full px-[2px] pt-[6px] text-left text-[14px] leading-[1.4] text-black/50 empty:hidden`;

// 표: 에디터 TableBlock과 동일한 노션풍 보더 테이블 (내용 폭에 맞춤, 셀 보더 + 헤더 음영)
export const Table = tw.table`post-table my-3 w-full border-collapse`;
export const Thead = tw.thead``;
export const Tbody = tw.tbody``;
export const Tr = tw.tr``;
// 헤더 행: 음영 + 볼드. 첫 열(헤더 열)은 globals.css에서 별도 강조.
export const Th = tw.th`border border-[#e9e9e7] bg-[#f4f3f1] px-[10px] py-[8px] text-left align-top text-[14px] font-semibold text-(--text-strong)`;
export const Td = tw.td`border border-[#e9e9e7] px-[10px] py-[7px] text-left align-top text-[14px] text-(--text)`;
