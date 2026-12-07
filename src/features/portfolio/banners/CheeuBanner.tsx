import { ProductHero } from "../components/ProductHero";

export function CheeuBanner() {
    return (
        <ProductHero
            eyebrow="CHEEU. Forest N"
            title={
                <>
                    폐쇄망 설치형
                    <br />
                    VR 정신건강 훈련
                </>
            }
            desc="폐쇄망 노트북에 설치되는 VR 심리치료 훈련 의료기기. 설치·업데이트·백업·보안을 자체 구현해 변경 허가를 받았습니다."
            color="#2f7d46"
            soft="#e8f3ea"
            primary={{ label: "기업 바로가기", href: "https://www.mindsai.co.kr/", external: true }}
            secondary={{ label: "시험성적서 보기", href: "/post/chiyu-forest-security" }}
            meta="폐쇄망 설치형 SaMD · KS X IEC 62443-4-2 · 2026.04 의료기기 변경 허가"
            screen={{ src: "/assets/portfolio/cheeu/login.png", label: "CHEEU. Forest N · 로그인" }}
            visual={<img className="w-full max-w-[22rem] object-contain m:max-w-[14rem]" src="/assets/portfolio/medsec/cheeu-logo.png" alt="CHEEU. Forest N" />}
        />
    );
}
