import { ProductHero } from "../components/ProductHero";

const partners = [
    { alt: "강남세브란스병원", src: "/assets/portfolio/minds-navi/partners/gangnam-severance-hospital.png", className: "max-h-7" },
    { alt: "세브란스 헬스체크업", src: "/assets/portfolio/minds-navi/partners/severance-health-checkup.jpg", className: "max-h-12" },
    { alt: "U2BIO", src: "/assets/portfolio/minds-navi/partners/u2bio.png", className: "max-h-9" },
    { alt: "서울권역 난임·임산부심리상담센터", src: "/assets/portfolio/minds-navi/partners/seoul-pregnancy-counseling-center.gif", className: "max-h-6" },
    { alt: "횡성군정신건강복지센터", src: "/assets/portfolio/minds-navi/partners/hoengseong-mental-health-center.png", className: "max-h-8" },
    { alt: "학생마인드케어센터", src: "/assets/portfolio/minds-navi/partners/mind-care-support.png", className: "max-h-7" },
];

export function MindsNaviBanner() {
    return (
        <ProductHero
            eyebrow="Minds. NAVI"
            title={
                <>
                    정신건강
                    <br />
                    분석평가
                </>
            }
            desc="심리평가로 우울 상태와 정신건강 취약·보호요인을, 타액 Cortisol·DHEA 분석으로 스트레스 지수를 확인해 종합결과와 솔루션을 제시하는 우울증 진단 보조 의료기기입니다."
            color="#1a8f7a"
            soft="#e6f4f1"
            primary={{ label: "기업 바로가기", href: "https://www.mindsai.co.kr/", external: true }}
            secondary={{ label: "Minds. NAVI AI 보기", href: "/portfolio/mnai" }}
            screen={{ src: "/assets/portfolio/minds-navi/dashboard.png", label: "Minds. NAVI · 관리자 대시보드", phone: "/assets/portfolio/minds-navi/survey/03.png" }}
            visual={<img className="h-52 object-contain m:h-28" src="/assets/portfolio/minds-navi/minds-navi-logo.png" alt="Minds. NAVI" />}
            partners={{ label: "Minds. NAVI와 협력 중인 기관", logos: partners }}
        />
    );
}
