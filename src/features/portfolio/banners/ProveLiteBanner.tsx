import { ProductHero } from "../components/ProductHero";

const partners = [
    { alt: "PROVE Lite 파트너 1", src: "/assets/portfolio/prove-lite/medicheck_logo.jpg", className: "max-h-10" },
    { alt: "대한간호협회", src: "/assets/portfolio/prove-lite/nurseorg_logo.jpg", className: "max-h-10" },
    { alt: "PROVE Lite 파트너 3", src: "/assets/portfolio/prove-lite/samsunglogitech_logo.png", className: "max-h-8" },
    { alt: "동화약품", src: "/assets/portfolio/prove-lite/donghwa_logo.svg", className: "max-h-8" },
];

export function ProveLiteBanner() {
    return (
        <ProductHero
            eyebrow="PROVE Lite"
            title={
                <>
                    자가 설문으로 보는
                    <br />
                    심리지표 평가
                </>
            }
            desc="자가 설문으로 우울 증상과 스트레스 상태를 알아보는 정신건강 분석평가 프로그램입니다."
            color="#416bac"
            soft="#e8eef7"
            primary={{ label: "기업 바로가기", href: "https://www.mindsai.co.kr/", external: true }}
            secondary={{ label: "다른 포트폴리오", href: "/portfolio" }}
            screen={{ src: "/assets/portfolio/prove-lite/admin_layout.png", label: "PROVE Lite · 관리자 화면" }}
            visual={<img className="h-20 object-contain m:h-12" src="/assets/portfolio/prove-lite/prove_l_logo.png" alt="PROVE Lite" />}
            partners={{ label: "PROVE Lite를 사용하는 파트너", logos: partners }}
        />
    );
}
