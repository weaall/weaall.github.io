"use client";

import { useRef } from "react";
import { AdminLayoutIcon, CloudIcon, CodeIcon, LicenseIcon, LogicIcon, UserLayoutIcon } from "@/components/ui/icons/PortfolioIcons";
import { DiagramPanel, FactGrid, OverviewCard, OverviewGrid, ScreenRow, SectionTitle, TaskCard } from "@/features/portfolio/components";
import { MindsNaviAppArch, MindsNaviFlow, MindsNaviSystemArch } from "./MindsNaviArch";

const C = "#1a8f7a";

/* ---------------- 다이어그램 데이터 ---------------- */

/** 설문 화면 주소. 그림을 다시 만들 때마다 v 를 올려 캐시를 끊는다. */
const shot = (n: string) => `/assets/portfolio/minds-navi/survey/${n}.png?v=2`;

/** 실제 설문 앱 화면 — 본인인증부터 타액 채취 안내까지 */
const surveyShots = [
    { src: shot("01"), label: "본인인증" },
    { src: shot("02"), label: "평가 항목 안내" },
    { src: shot("03"), label: "문항 응답" },
    { src: shot("04"), label: "제출 완료" },
    { src: shot("05"), label: "타액 채취 안내" },
];

/* ---------------- 컴포넌트 ---------------- */

export function MindsNaviSections() {
    const systemRef = useRef<HTMLDivElement>(null);
    const appRef = useRef<HTMLDivElement>(null);
    const flowRef = useRef<HTMLDivElement>(null);
    const surveyRef = useRef<HTMLDivElement>(null);
    const adminRef = useRef<HTMLDivElement>(null);
    const licenseRef = useRef<HTMLDivElement>(null);

    const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    return (
        <div className="w-full flex flex-col">
            <SectionTitle center>프로젝트 오버뷰</SectionTitle>

            <OverviewGrid>
                <OverviewCard
                    icon={CloudIcon}
                    color={C}
                    title="시스템 아키텍처"
                    description="Google Cloud 기반, PDF 렌더링을 분리한 시스템"
                    onClick={() => scrollTo(systemRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/minds-navi/mnv_sys.png" alt="시스템 아키텍처" />}
                />
                <OverviewCard
                    icon={CodeIcon}
                    color={C}
                    title="어플리케이션 아키텍처"
                    description="NestJS 기반의 역할별 모듈형 API 서버"
                    onClick={() => scrollTo(appRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/minds-navi/mnv_app.png" alt="어플리케이션 아키텍처" />}
                />
                <OverviewCard
                    icon={LogicIcon}
                    color={C}
                    title="서비스 플로우"
                    description="B2B2C 기반 설문 · 타액 검사 서비스"
                    onClick={() => scrollTo(flowRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/minds-navi/mnv_flow.png" alt="서비스 플로우" />}
                />
                <OverviewCard
                    icon={UserLayoutIcon}
                    color={C}
                    title="사용자 설문 앱"
                    description="크로스 플랫폼 기반 설문 · 키트 신청 서비스"
                    onClick={() => scrollTo(surveyRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/minds-navi/mnv_survey.png" alt="설문 앱 화면" />}
                />
                <OverviewCard
                    icon={AdminLayoutIcon}
                    color={C}
                    title="관리자 대시보드"
                    description="3계층 권한 기반 운영 및 정산 대시보드"
                    onClick={() => scrollTo(adminRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/minds-navi/mnv_admin.png" alt="관리자 대시보드" />}
                />
                <OverviewCard
                    icon={LicenseIcon}
                    color={C}
                    title="의료기기 품목허가"
                    description="식약처 2등급 디지털의료기기 품목허가 (제허 25-259호)"
                    onClick={() => scrollTo(licenseRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/minds-navi/mnv_license.png" alt="의료기기 품목허가" />}
                />
            </OverviewGrid>

            {/* 시스템 아키텍처 */}
            <div ref={systemRef} className="pt-20">
                <SectionTitle>시스템 아키텍처</SectionTitle>
                <div className="flex flex-col gap-6">
                    <DiagramPanel title="Google Cloud 기반, PDF 렌더링을 분리한 아키텍처">
                        <MindsNaviSystemArch />
                    </DiagramPanel>
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="PDF 생성 파이프라인 분리" bullets={["렌더링 전용 컨테이너 분리", "브라우저 인스턴스 재사용", "API 서버 부하 감소", "렌더러 독립 확장"]} />
                        <TaskCard index={2} color={C} title="GitHub Actions 배포 자동화" bullets={["키 파일 없는 클라우드 인증", "스키마 동기화 · 재시작 자동화", "프론트 3종 · API 파이프라인 단일화"]} />
                        <TaskCard index={3} color={C} title="다국어 결과지" bullets={["결과지 템플릿 한 · 영 분리", "PDF · 이미지 출력 지원", "결과지 API 언어 선택"]} />
                    </div>
                </div>
            </div>

            {/* 어플리케이션 아키텍처 */}
            <div ref={appRef} className="pt-20">
                <SectionTitle>어플리케이션 아키텍처</SectionTitle>
                <div className="flex flex-col gap-6">
                    <DiagramPanel title="NestJS 기반 모듈형 API 아키텍처">
                        <MindsNaviAppArch />
                    </DiagramPanel>
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="3계층 B2B 권한 모델" bullets={["총판 · 대리점 · 병원 계층 구조", "기능 × 역할 권한 매트릭스", "발주 · 계약 · 정산 분리", "App Router · FSD 구조 전환"]} />
                        <TaskCard
                            index={2}
                            color={C}
                            title="규칙 기반 통합 판정"
                            bullets={["성별 · 채취 시점 · 연령별 참조범위", "심리 · 타액 등급 종합 판정", "동일 입력 동일 결과 보장"]}
                        />
                        <TaskCard index={3} color={C} title="세션 · 알림 실시간 처리" bullets={["중복 로그인 강제 종료", "로그인 이력 · 비밀번호 정책 관리", "알림톡 발송 · 문자 대체 발송"]} />
                    </div>
                </div>
            </div>

            {/* 서비스 플로우 */}
            <div ref={flowRef} className="pt-20">
                <SectionTitle>서비스 플로우</SectionTitle>
                <DiagramPanel title="설문 제공 및 판정 · 결과지 발송 자동화" desc="기관별 링크 · QR 발급 → 수검자 참여 → 검사 결과 수신 시 자동 판정 → 결과지 알림톡 발송">
                    <MindsNaviFlow />
                </DiagramPanel>
            </div>

            {/* 사용자 설문 앱 */}
            <div ref={surveyRef} className="pt-20">
                <SectionTitle>사용자 설문 앱</SectionTitle>
                <div className="flex flex-col gap-10">
                    <ScreenRow shots={surveyShots} />
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="인증 경로 이원화" bullets={["문자 인증 · 본인인증 선택", "진입 경로별 가드 분리"]} />
                        <TaskCard index={2} color={C} title="한 · 영 설문" bullets={["문항 · 안내 다국어 지원", "영문 결과지 연동"]} />
                        <TaskCard index={3} color={C} title="인앱 브라우저 대응" bullets={["카카오 · 사파리 이탈 안내", "중단 후 재진입 처리"]} />
                    </div>
                </div>
            </div>

            {/* 관리자 대시보드 */}
            <div ref={adminRef} className="pt-20">
                <SectionTitle>관리자 대시보드</SectionTitle>
                <DiagramPanel title="본사 · 총판 · 대리점 · 병원 콘솔" desc="운영 현황 · 월별 정산 · QR 관리 · 결과지 조회 · 검체 데이터 업로드">
                    <img className="w-full object-contain" src="/assets/portfolio/minds-navi/dashboard.png" alt="Minds. NAVI 운영 대시보드" />
                </DiagramPanel>
            </div>

            {/* 의료기기 품목허가 */}
            <div ref={licenseRef} className="pt-20">
                <SectionTitle>의료기기 품목허가</SectionTitle>
                <div className="flex flex-col gap-6">
                    <FactGrid
                        color={C}
                        facts={[
                            { value: "2등급", label: "식약처 디지털의료기기 품목허가" },
                            { value: "제허 25-259호", label: "품목허가번호 · 2025-04-17" },
                            { value: "기술 + 임상", label: "기술문서·임상자료 심사 완료" },
                            { value: "KCD-F32", label: "주요우울장애군 선별(screen)" },
                        ]}
                    />
                    <div className="grid grid-cols-2 gap-6 m:grid-cols-1">
                        <TaskCard
                            index={1}
                            color={C}
                            title="심리 평가 소프트웨어"
                            bullets={["품목분류 E06050.01 · 2등급 의료기기", "Psychological assessment software", "버전 1.0.0 · 독립형 소프트웨어(SaMD)"]}
                        />
                        <TaskCard
                            index={2}
                            color={C}
                            title="선별 사용목적"
                            bullets={[
                                "6종 심리지표(성인애착·성장기부정경험·회복탄력성·마음헤아리기·우울증상·자살위험성)",
                                "타액호르몬 Cortisol · DHEA 병용",
                                "주요우울장애군(KCD-F32) 의심 대상자 선별",
                            ]}
                        />
                    </div>
                    <p className="text-[13px] text-gray-400 break-keep">
                        주식회사 마인즈에이아이 제조 · 제조업 허가 제8769호(2025-01-16). 공개된 식약처 의료기기 품목정보 기준.
                    </p>
                </div>
            </div>
        </div>
    );
}
