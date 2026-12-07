import { ProductHero } from "../components/ProductHero";

export function MnaiBanner() {
    return (
        <ProductHero
            eyebrow="Minds. NAVI AI"
            title={
                <>
                    AI 우울 판정 보조
                    <br />
                    클라우드형 SaMD
                </>
            }
            desc={
                // 원래 3줄 문구 유지 — 줄이 길어 18px 로 맞춘다
                <span className="block text-[18px] leading-[1.6] m:text-[16px]">
                    <span style={{ color: "#1d6f8f" }}>심리평가</span>와 타액 코르티솔 분석으로 우울·스트레스 상태를 확인
                    <br className="m:hidden" /> <span style={{ color: "#1d6f8f" }}>AI 모델</span>이 판정하고 <span className="text-[#ec4e25]">SHAP 기여도</span>로 근거까지 설명하여
                    <br className="m:hidden" /> 종합결과와 솔루션을 제시하는 클라우드형 소프트웨어 의료기기
                </span>
            }
            color="#1d6f8f"
            soft="#e6f0f4"
            primary={{ label: "기업 바로가기", href: "https://www.mindsai.co.kr/", external: true }}
            secondary={{ label: "시험성적서 보기", href: "/post/mnai-security-test" }}
            meta="네이버 클라우드 NKS · 디지털의료기기 품목허가 D 제허 26-6호 · DGMP 별표 3·4"
            screen={{ src: "/assets/portfolio/mnai/dashboard/home.png?v=3", label: "Minds. NAVI AI · 관리자 대시보드", phone: "/assets/portfolio/mnai/survey/07.png?v=2" }}
            visual={<img className="w-full max-w-[20rem] object-contain m:max-w-[13rem]" src="/assets/portfolio/mnai/logo-vertical.png" alt="Minds. NAVI AI" />}
        />
    );
}
