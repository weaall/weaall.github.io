"use client";

import React from "react";
import CodeBlock, { type CodeStyles } from "./CodeBlock";

// CodeBlock은 순수 컴포넌트(hljs는 useMemo에서 동기 실행, 브라우저 API는 복사 onClick 안에만)라
// SSR로 렌더해도 안전하다. 이전엔 dynamic(ssr:false)로 지연 로드해 코드가 정적 HTML에 담기지 않았고,
// 클라이언트 청크 로드에 의존해 (특히 코드블록이 많은 글에서) 간헐적으로 빈 화면이 되곤 했다.
// → 정적 import로 서버 렌더링해 코드가 항상 HTML에 들어가게 한다.
export function makeCode(styles: CodeStyles) {
    return function Code(props: { className?: string; children?: React.ReactNode }) {
        // 인라인 `코드` 는 언어 클래스도 줄바꿈도 없다 — 블록(div)으로 그리면 <p> 안에 div 가 들어가 문단이 깨진다
        if (!props.className && typeof props.children === "string" && !props.children.includes("\n")) {
            return <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-[0.9em] text-[#c2410c]">{props.children}</code>;
        }
        return <CodeBlock {...props} styles={styles} />;
    };
}
