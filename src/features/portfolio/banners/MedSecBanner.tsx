import { ProductHero } from "../components/ProductHero";
import { CASES, GUIDELINE } from "../sections/medsec/content";

const STATS = [
    { v: String(CASES.length), l: "허가 받은 SaMD" },
    { v: "35", l: "IEC 62443-4-2 항목" },
    { v: "6", l: "보안 영역" },
];

/** 의료기기 사이버보안 페이지 히어로. 제품 로고 대신 식약처 마크를 오른쪽에 둔다. */
export function MedSecBanner() {
    return (
        <ProductHero
            eyebrow="의료기기 인허가 · 디지털의료기기 GMP"
            title={
                <>
                    의료기기 인프라
                    <br />및 사이버보안 설계
                </>
            }
            desc="의료기기 사이버보안 시험성적서를 위한 인프라 설계·구축, 시스템 아키텍처, 인증·암호화·감사로그·백업/복구 구현."
            color="#2f5aa8"
            soft="#e8eef7"
            primary={{ label: "관련 프로젝트 보기", href: "#cases" }}
            secondary={{ label: "TTA 시험 후기", href: "/post/mnai-tta-cloud-test" }}
            meta={GUIDELINE.version}
            extra={
                <dl className="mt-8 flex gap-10 border-t border-[#e9e9e7] pt-6 m:w-full m:justify-center m:gap-6">
                    {STATS.map((s) => (
                        <div key={s.l} className="flex flex-col m:items-center">
                            <dt className="order-2 text-[13px] text-gray-500">{s.l}</dt>
                            <dd className="text-[2rem] font-bold leading-tight text-[#2f5aa8]">{s.v}</dd>
                        </div>
                    ))}
                </dl>
            }
            visual={<img className="h-28 w-auto max-w-full object-contain m:h-16" src="/assets/portfolio/medsec/mfds-logo.svg" alt="식품의약품안전처" />}
        />
    );
}
