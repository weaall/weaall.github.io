"use client";

import { FeatureRow } from "@/features/portfolio/components";

const C = "#416bac";

export default function SystemArchitecture() {
    return (
        <FeatureRow
            color={C}
            label="시스템 아키텍처"
            title="비용을 줄이려 AWS 서버리스로 옮겼습니다"
            desc="상시 서버 대신 서버리스로 전환하고, GitLab CI/CD에서 CloudFormation으로 배포를 자동화했습니다."
            visual={<img className="w-full object-contain" src="/assets/portfolio/prove-lite/aws_arch_origin.png" alt="PROVE Lite AWS 서버리스 아키텍처" />}
            points={[
                { title: "서버리스 아키텍처로 전환", items: ["비용 최적화", "효율적 트래픽 관리", "인프라 관리 부담 감소 · 빠른 개발 속도"] },
                { title: "GitLab CI/CD · CloudFormation 배포 자동화", items: ["인프라 정의를 코드로 관리", "파이프라인에서 스택 배포"] },
            ]}
            below={
                <div className="rounded-xl bg-[#f6f5f4] p-6 m:p-4">
                    <img className="mx-auto w-full max-w-[360px] object-contain" src="/assets/portfolio/prove-lite/cicd.png" alt="GitLab CI/CD 배포 흐름" />
                </div>
            }
        />
    );
}
