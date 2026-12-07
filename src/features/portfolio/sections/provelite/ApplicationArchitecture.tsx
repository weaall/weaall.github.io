"use client";

import { FeatureRow } from "@/features/portfolio/components";

const C = "#416bac";

export default function ApplicationArchitecture() {
    return (
        <FeatureRow
            reverse
            color={C}
            label="어플리케이션 아키텍처"
            title="Next.js 하나로 묶은 SSR 구조"
            desc="프론트와 백엔드를 모노레포로 합쳐 배포 파이프라인을 하나로 줄였습니다."
            visual={<img className="w-full object-contain" src="/assets/portfolio/prove-lite/app_arch_origin.png" alt="PROVE Lite Next.js SSR 아키텍처" />}
            points={[
                { title: "FE/BE 통합", items: ["모노레포 도입", "배포 파이프라인 단일화", "코드 공유 및 재사용성 증대"] },
                { title: "평가 · 결과 알림을 위한 Cron 도입", items: ["고객사 요구사항 반영", "평가 미완료자 리마인드 알림톡", "평가 결과 일괄 발송"] },
                { title: "Puppeteer 구조 개선", items: ["가상 브라우저 리소스 관리", "인스턴스 리소스 사용량 개선"] },
            ]}
        />
    );
}
