"use client";

import { FeatureRow } from "@/features/portfolio/components";

const C = "#416bac";

export default function ServiceFlow() {
    return (
        <FeatureRow
            color={C}
            label="서비스 플로우"
            title="설문 제공부터 결과 생성 · 발송까지 자동화"
            visual={<img className="w-full object-contain" src="/assets/portfolio/prove-lite/service_flow_origin.png" alt="PROVE Lite 서비스 플로우" />}
            points={[]}
        />
    );
}
