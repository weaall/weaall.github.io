"use client";

import { AdminLayoutIcon, AWSIcon, CodeIcon, EtcIcon, LogicIcon, UserLayoutIcon } from "@/components/ui/icons/PortfolioIcons";
import ApplicationArchitecture from "./ApplicationArchitecture";
import { roboto } from "@/utils/font";
import SystemArchitecture from "./SystemArchitecture";
import UserLayout from "./UserLayout";
import { useRef } from "react";
import ServiceFlow from "./ServiceFlow";

export function ProveLiteSections() {
    const awsArchRef = useRef<HTMLDivElement>(null);
    const appArchRef = useRef<HTMLDivElement>(null);
    const serviceFlowRef = useRef<HTMLDivElement>(null);
    const userLayoutRef = useRef<HTMLDivElement>(null);
    const adminLayoutRef = useRef<HTMLDivElement>(null);

    const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
        ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="w-full flex flex-col">
            <h2 className="text-[2.625rem] text-[#191918] text-center font-bold tracking-[-0.09375rem]">프로젝트 오버뷰</h2>

            <div className="w-full flex flex-col pt-6 gap-6">
                <div className="w-full flex gap-6 m:flex-col">
                    <div
                        onClick={() => scrollToRef(awsArchRef)}
                        className="w-1/3 h-[22rem] bg-[#f6f5f4] m:w-full rounded-xl flex flex-col border-2 border-transparent overflow-hidden cursor-pointer group"
                    >
                        <div className="w-full h-1/2 flex flex-col p-8">
                            <div className="w-8 h-8 mb-2">
                                <AWSIcon color="#416bac" />
                            </div>
                            <h3 className="text-lg font-bold mb-1 text-[#191918]">시스템 아키텍처</h3>
                            <p className="text-[#191918] text-base">AWS 서버리스 기반, 트래픽에 맞춰 비용이 최적화된 시스템</p>
                        </div>
                        <div className=" pl-8 w-full h-1/2 overflow-hidden">
                            <img
                                className="object-contain w-full rounded-tl-xl border-2 border-[#ededeb] shadow-lg transition-transform duration-300 group-hover:scale-110 origin-top-left"
                                src="/assets/portfolio/prove-lite/aws_arch.png"
                                alt=""
                            />
                        </div>
                    </div>

                    <div
                        onClick={() => scrollToRef(appArchRef)}
                        className="w-1/3 h-[22rem] bg-[#f6f5f4] m:w-full rounded-xl flex flex-col border-2 border-transparent overflow-hidden cursor-pointer group"
                    >
                        <div className="w-full h-1/2 flex flex-col p-8">
                            <div className="w-8 h-8 mb-2">
                                <CodeIcon color="#416bac" />
                            </div>
                            <h3 className="text-lg font-bold mb-1 text-[#191918]">어플리케이션 아키텍처</h3>
                            <p className="text-[#191918] text-base">Next.js 기반의 서버 사이드 렌더링(SSR) 웹 애플리케이션</p>
                        </div>
                        <div className=" pl-8 w-full h-1/2 overflow-hidden">
                            <img
                                className="object-contain w-full rounded-tl-xl border-2 border-[#ededeb] shadow-lg transition-transform duration-300 group-hover:scale-110 origin-top-left"
                                src="/assets/portfolio/prove-lite/app_arch.png"
                                alt=""
                            />
                        </div>
                    </div>

                    <div 
                        onClick={() => scrollToRef(serviceFlowRef)}
                        className="w-1/3 h-[22rem] bg-[#f6f5f4] m:w-full rounded-xl flex flex-col border-2 border-transparent overflow-hidden cursor-pointer group">
                        <div className="w-full h-1/2 flex flex-col p-8">
                            <div className="w-8 h-8 mb-2 p-[1px]">
                                <LogicIcon color="#416bac" />
                            </div>
                            <h3 className="text-lg font-bold mb-1">서비스 플로우</h3>
                            <p>B2B2C 기반 설문 평가 서비스 </p>
                        </div>
                        <div className=" pl-8 w-full h-1/2 overflow-hidden">
                            <img
                                className="object-contain w-full rounded-tl-xl border-2 border-[#ededeb] shadow-lg transition-transform duration-300 group-hover:scale-110 origin-top-left"
                                src="/assets/portfolio/prove-lite/service_flow.png"
                                alt=""
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full flex gap-6 m:flex-col">
                    <div
                        onClick={() => scrollToRef(userLayoutRef)}
                        className="w-1/3 h-[22rem] bg-[#f6f5f4] m:w-full rounded-xl flex flex-col border-2 border-transparent overflow-hidden cursor-pointer group"
                    >
                        <div className="w-full h-1/2 flex flex-col p-8">
                            <div className="w-8 h-8 mb-2">
                                <UserLayoutIcon color="#416bac" />
                            </div>
                            <h3 className="text-lg font-bold mb-1">유저 앱</h3>
                            <p>크로스 플랫폼 기반 자가 설문 평가 서비스</p>
                        </div>
                        <div className=" pl-8 w-full h-1/2 overflow-hidden">
                            <img
                                className="object-contain w-full rounded-tl-xl border-2 border-[#ededeb] shadow-lg transition-transform duration-300 group-hover:scale-110 origin-top-left"
                                src="/assets/portfolio/prove-lite/user_layout.png"
                                alt=""
                            />
                        </div>
                    </div>

                    <div
                        onClick={() => scrollToRef(adminLayoutRef)}
                        className="w-1/3 h-[22rem] bg-[#f6f5f4] m:w-full rounded-xl flex flex-col border-2 border-transparent overflow-hidden cursor-pointer group"
                    >
                        <div className="w-full h-1/2 flex flex-col p-8">
                            <div className="w-8 h-8 mb-2">
                                <AdminLayoutIcon color="#416bac" />
                            </div>
                            <h3 className="text-lg font-bold mb-1">어드민 대시보드</h3>
                            <p>웹 기반 서비스 운영 및 통계 분석 대시보드</p>
                        </div>
                        <div className=" pl-8 w-full h-1/2 overflow-hidden">
                            <img
                                className="object-contain w-full rounded-tl-xl border-2 border-[#ededeb] shadow-lg transition-transform duration-300 group-hover:scale-110 origin-top-left"
                                src="/assets/portfolio/prove-lite/admin_layout.png"
                                alt=""
                            />
                        </div>
                    </div>

                    <div className="w-1/3 h-[22rem] bg-[#f6f5f4] m:w-full rounded-xl flex flex-col border-2 border-transparent overflow-hidden cursor-pointer group">
                        <div className="w-full h-1/2 flex flex-col p-8">
                            <div className="w-8 h-8 mb-2">
                                <EtcIcon color="#416bac" />
                            </div>
                            <h3 className="text-lg font-bold mb-1">기타</h3>
                            <p>기타</p>
                        </div>
                        <div className=" pl-8 w-full h-1/2 overflow-hidden">
                            <img
                                className="object-contain w-full rounded-tl-xl border-2 border-[#ededeb] shadow-lg transition-transform duration-300 group-hover:scale-110 origin-top-left"
                                src="/assets/portfolio/prove-lite/aws_arch.png"
                                alt=""
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div ref={awsArchRef} className="scroll-mt-20 pt-32 m:pt-20">
                <SystemArchitecture />
            </div>

            <div ref={appArchRef} className="scroll-mt-20 pt-32 m:pt-20">
                <ApplicationArchitecture/>
            </div>

            <div ref={serviceFlowRef} className="scroll-mt-20 pt-32 m:pt-20">
                <ServiceFlow/>
            </div>

            <div ref={userLayoutRef} className="scroll-mt-20 pt-32 m:pt-20">
                <UserLayout />
            </div>

            <div ref={adminLayoutRef} className="scroll-mt-20 pt-32 m:pt-20">
                <p className="text-center text-[14px] font-semibold text-[#416bac]">관리자 웹 레이아웃</p>
                <h2 className="mt-2 break-keep pb-8 text-center text-[2.625rem] font-bold leading-[3rem] tracking-[-0.09375rem] text-black/95 m:text-[1.75rem] m:leading-tight">고객사 · 평가 · 결과를 관리하는 콘솔</h2>
                <div className="rounded-xl bg-[#f6f5f4] p-6 m:p-3">
                    <img className="w-full rounded-lg border border-[#e9e9e7] object-contain" src="/assets/portfolio/prove-lite/admin_layout_origin.png" alt="PROVE Lite 관리자 웹 레이아웃" />
                </div>
            </div>
        </div>
    );
}
