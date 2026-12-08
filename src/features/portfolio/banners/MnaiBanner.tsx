import * as tw from "@/components/banner/Banner.styles";

const C = "#1d6f8f";

const partners = [
    { name: "용인세브란스병원", logo: "/assets/portfolio/mnai/partners/yongin-severance.png", className: "max-h-7" },
    { name: "강남세브란스병원", logo: "/assets/portfolio/minds-navi/partners/gangnam-severance-hospital.png", className: "max-h-7" },
    { name: "원주세브란스기독병원", logo: "/assets/portfolio/mnai/partners/wonju-severance.jpg", className: "max-h-8" },
    { name: "전남대학교병원", logo: "/assets/portfolio/mnai/partners/cnuh.jpg", className: "max-h-8" },
    { name: "대전을지대학교병원", logo: "/assets/portfolio/mnai/partners/eulji.jpg", className: "max-h-6" },
    { name: "해운대백병원", logo: "/assets/portfolio/mnai/partners/haeundae-paik.png", className: "max-h-9" },
    { name: "국립교통재활병원", logo: "/assets/portfolio/mnai/partners/ntrh.png", className: "max-h-6" },
    { name: "한림대학교병원", logo: "/assets/portfolio/mnai/partners/hallym.svg", className: "max-h-7" },
];

export function MnaiBanner() {
    return (
        <div className="w-full h-auto flex flex-col">
            <div className="w-full h-auto flex m:flex-col-reverse">
                <tw.StartWrap className="m:items-center m:text-center">
                    <tw.Title className="hidden m:flex m:flex-col m:text-center">
                        <span className="whitespace-nowrap text-[4rem] tracking-[-0.28rem] m:text-[2.5rem]">AI 우울 판정 보조</span>
                        <span className="whitespace-nowrap text-[4rem] tracking-[-0.28rem] m:text-[2.5rem]">클라우드형 SaMD</span>
                    </tw.Title>
                    <tw.Title className="block m:hidden text-[#191918]">
                        <span className="block whitespace-nowrap text-[4rem] tracking-[-0.28rem]">AI 우울 판정 보조</span>
                        <span className="block whitespace-nowrap text-[4rem] tracking-[-0.28rem]">클라우드형 SaMD</span>
                    </tw.Title>
                    <p className="text-[1.25rem] leading-relaxed tracking-tighter font-medium text-[#191918] m:text-[1rem] m:leading-normal break-keep">
                        <span style={{ color: C }}>심리평가</span>
                        {"와 타액 코르티솔 분석으로 우울·스트레스 상태를 확인"}
                        <br />
                        <span style={{ color: C }}>AI 모델</span>
                        {"이 판정하고 "}
                        <span className="text-[#ec4e25]">SHAP 기여도</span>
                        {"로 근거까지 설명하여"}
                        <br />
                        {"종합결과와 솔루션을 제시하는 클라우드형 소프트웨어 의료기기"}
                    </p>
                    <tw.BtnWrap className="m:flex-wrap m:justify-center">
                        <a
                            className="px-6 py-3 text-white rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                            style={{ background: C }}
                            href="https://www.mindsai.co.kr/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            기업 바로가기
                        </a>
                        {/* 저장소 규칙: 내부 링크는 하드 내비게이션(<a>) 사용 */}
                        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                        <a className="px-6 py-3 bg-[#e6f0f4] rounded-lg hover:bg-[#d6e6ec] transition-colors cursor-pointer" style={{ color: C }} href="/post/mnai-security-test">
                            시험성적서 보기
                        </a>
                    </tw.BtnWrap>
                    <p className="max-w-full text-[11px] font-normal tracking-tight text-gray-400 m:text-center break-keep">
                        클라우드형 SaMD · 네이버 클라우드 NKS · 디지털의료기기 품목허가 D 제허 26-6호 · DGMP 별표 3·4
                    </p>
                </tw.StartWrap>

                <tw.EndWrap>
                    <div className="flex w-full justify-center items-center my-auto mx-auto">
                        <img className="w-full max-w-[26rem] object-contain m:max-w-[16rem]" src="/assets/portfolio/mnai/logo-vertical.png" alt="Minds. NAVI AI" />
                    </div>
                    <div className="w-full h-px m:hidden" style={{ background: C }} />
                </tw.EndWrap>
            </div>

            <div className="flex flex-col w-full mb-4 mt-32">
                <p className="font-normal text-xs leading-4 mx-auto mb-5 tracking-[-0.0078125rem]">함께하는 곳</p>
                <div className="grid grid-cols-4 gap-x-10 gap-y-6 items-center px-8 m:grid-cols-2 m:px-4">
                    {partners.map((partner) => (
                        <div key={partner.name} className="h-16 flex items-center justify-center">
                            <img className={`w-full object-contain ${partner.className}`} src={partner.logo} alt={partner.name} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
