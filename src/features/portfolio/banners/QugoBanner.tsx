import { roboto } from "@/utils/font";
import * as tw from "@/components/banner/Banner.styles";

/** 다른 포트폴리오 배너(CHEEU · Minds. NAVI)와 같은 틀 — 왼쪽 제목 · 설명 · 버튼, 오른쪽 로고, 아래 기관 줄 */

const C = "#2c3853";
const Q = "/assets/portfolio/qugo/";

const partners = [
    { name: "모두의창업", logo: Q + "modu-startup.png", className: "max-h-9" },
    { name: "한국핀테크지원센터", logo: Q + "fintech-center-korea.png", className: "max-h-9" },
];

export function QugoBanner() {
    return (
        <div className="w-full h-auto flex flex-col">
            <div className="w-full h-auto flex m:flex-col-reverse">
                <tw.StartWrap className="m:items-center m:text-center">
                    <tw.Title className="hidden m:flex m:flex-col m:text-center">
                        <span className="whitespace-nowrap text-[4rem] tracking-[-0.28rem] m:text-[2.5rem]">기업 마음건강 문진</span>
                        <span className="whitespace-nowrap text-[4rem] tracking-[-0.28rem] m:text-[2.5rem]">
                            플랫폼 <span className={`${roboto.className} tracking-[0.04em]`}>QUGO</span>
                        </span>
                    </tw.Title>
                    <tw.Title className="block m:hidden text-[#191918]">
                        <span className="block whitespace-nowrap text-[4rem] tracking-[-0.28rem]">기업 마음건강 문진</span>
                        <span className="block whitespace-nowrap text-[4rem] tracking-[-0.28rem]">
                            플랫폼 <span className={`tracking-[0.04em] ${roboto.className}`}>QUGO</span>
                        </span>
                    </tw.Title>
                    <p className="text-[1.25rem] leading-relaxed tracking-tighter font-medium text-[#191918] m:text-[1rem] m:leading-normal break-keep">
                        {/* 윗줄이 길어 자간만 좁혀 두 줄 폭을 맞춘다 */}
                        <span className="tracking-[-0.11em]">
                            {"직무스트레스 · 번아웃 · 감정노동 등 "}
                            <span style={{ color: C }} className="font-bold">
                                20여 종 척도
                            </span>
                            {"의 온라인 문진"}
                        </span>
                        <br />
                        {"결과지와 기업 리포트, "}
                        <span className="text-[#ec4e25]">심리상담센터 연계</span>
                        {"까지 잇는 플랫폼"}
                    </p>
                    <tw.BtnWrap className="m:flex-wrap m:justify-center">
                        <a
                            className="px-6 py-3 text-white rounded-lg hover:opacity-80 transition-opacity cursor-pointer"
                            style={{ background: C }}
                            href="https://qugo.kr"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            qugo.kr 바로가기
                        </a>
                        <a className="px-6 py-3 bg-[#eceef4] rounded-lg hover:bg-[#dfe2ec] transition-colors cursor-pointer" style={{ color: C }} href="/portfolio">
                            다른 포트폴리오
                        </a>
                    </tw.BtnWrap>
                </tw.StartWrap>

                <tw.EndWrap>
                    <div className="flex w-full justify-center items-center my-auto mx-auto">
                        <img className="w-full max-w-[20rem] object-contain m:max-w-[12rem]" src="/assets/qugo-logo.png" alt="QUGO" />
                    </div>
                    <div className="w-full h-px m:hidden" style={{ background: C }} />
                </tw.EndWrap>
            </div>

            <div className="flex flex-col w-full mb-4 mt-32">
                <p className="font-normal text-xs leading-4 mx-auto mb-5 tracking-[-0.0078125rem]">2026 모두의창업 참여 · 한국핀테크지원센터 멘토링</p>
                <div className="flex items-center justify-center gap-20 px-8 m:gap-10 m:px-4">
                    {partners.map((partner) => (
                        <div key={partner.name} className="h-20 flex items-center justify-center">
                            <img className={`w-auto object-contain ${partner.className}`} src={partner.logo} alt={partner.name} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
