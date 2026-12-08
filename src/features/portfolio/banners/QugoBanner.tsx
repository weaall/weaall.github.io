import { ProductHero } from "../components/ProductHero";

const Q = "/assets/portfolio/qugo/";

const partners = [
    { alt: "모두의창업", src: Q + "modu-startup.png", className: "max-h-9" },
    { alt: "한국핀테크지원센터", src: Q + "fintech-center-korea.png", className: "max-h-9" },
];

export function QugoBanner() {
    return (
        <ProductHero
            eyebrow="QUGO · 개인 프로젝트"
            title={
                <>
                    직무스트레스 평가를
                    <br />
                    온라인 문진으로
                </>
            }
            desc="응답자는 휴대폰으로 문진에 답하고 바로 결과지를 받습니다. 기업은 회차 · 부서별 현황과 종합 리포트를 대시보드에서 봅니다. 기획부터 운영까지 혼자 만들고 있습니다."
            color="#2c3853"
            soft="#eceef4"
            primary={{ label: "qugo.kr 바로가기", href: "https://qugo.kr", external: true }}
            secondary={{ label: "다른 포트폴리오", href: "/portfolio" }}
            meta="2026.08 – 현재 · 기획 · 디자인 · 백엔드 · 프론트엔드 · 인프라 · 보안"
            screen={{ src: Q + "dash-home-1440.webp", label: "QUGO · 기업 대시보드 (예시 데이터)", phone: Q + "survey-scale.webp" }}
            visual={<img className="h-16 object-contain m:h-12" src="/assets/qugo-logo.png" alt="QUGO" />}
            partners={{ label: "2026 모두의창업 선정 · 한국핀테크지원센터 멘토링", logos: partners }}
        />
    );
}
