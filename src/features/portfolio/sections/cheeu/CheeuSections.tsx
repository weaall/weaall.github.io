"use client";

import { useRef } from "react";
import { AdminLayoutIcon, DatabaseIcon, PackageIcon, PipelineIcon, ShieldIcon } from "@/components/ui/icons/PortfolioIcons";
import { ArchDiagram, DiagramPanel, FactGrid, OverviewCard, OverviewGrid, SectionTitle, SecurityArea, SecurityAreaGrid, TaskCard } from "@/features/portfolio/components";
import { CheeuDataArch, CheeuUpdateArch } from "./CheeuArch";

const C = "#2f7d46";

/* ---------------- 다이어그램 데이터 ---------------- */


// MAI-CSIC-CH(v2.0.0) 시험성적서 항목별 판정 기준
const securityAreas: SecurityArea[] = [
    { code: "IA", name: "식별 · 인증", total: 8, na: 0, keys: ["관리자 · 사용자 · 기기 인증", "실패 잠금"] },
    { code: "UC", name: "사용 통제", total: 7, na: 0, keys: ["역할별 권한", "유휴 잠금", "감사기록"] },
    { code: "SI", name: "시스템 무결성", total: 11, na: 5, keys: ["서명 · 해시 검증", "다운그레이드 차단", "롤백"] },
    { code: "DC", name: "데이터 기밀성", total: 3, na: 0, keys: ["TLS", "저장 데이터 암호화", "비식별화"] },
    { code: "TRE", name: "적시 대응", total: 1, na: 0, keys: ["감사로그 접근 제한"] },
    { code: "RA", name: "자원 가용성", total: 5, na: 3, keys: ["검증된 백업", "복구 · 재구성"] },
];

const reportPages = [
    { src: "/assets/portfolio/cheeu/csic_ia01.png", alt: "IA-01 사용자 식별 및 인증" },
    { src: "/assets/portfolio/cheeu/csic_si09.png", alt: "SI-09 업데이트 진본성 · 무결성 검증" },
    { src: "/assets/portfolio/cheeu/csic_ra02.png", alt: "RA-02 의료기기 백업" },
];

/* ---------------- 컴포넌트 ---------------- */

export function CheeuSections() {
    const systemRef = useRef<HTMLDivElement>(null);
    const buildRef = useRef<HTMLDivElement>(null);
    const updateRef = useRef<HTMLDivElement>(null);
    const dataRef = useRef<HTMLDivElement>(null);
    const securityRef = useRef<HTMLDivElement>(null);
    const adminRef = useRef<HTMLDivElement>(null);

    const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    return (
        <div className="w-full flex flex-col">
            <SectionTitle center>프로젝트 오버뷰</SectionTitle>

            <OverviewGrid>
                <OverviewCard
                    icon={PackageIcon}
                    color={C}
                    title="시스템 아키텍처"
                    description="폐쇄망 노트북 기반의 설치형 컨테이너 시스템"
                    onClick={() => scrollTo(systemRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_sys_origin.png" alt="시스템 아키텍처" />}
                />
                <OverviewCard
                    icon={PipelineIcon}
                    color={C}
                    title="빌드 · 패키징"
                    description="단일 명령 기반 설치 파일 빌드 · 서명 자동화"
                    onClick={() => scrollTo(buildRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_update_origin.png" alt="빌드 · 패키징" />}
                />
                <OverviewCard
                    icon={ShieldIcon}
                    color={C}
                    title="오프라인 업데이트"
                    description="서명 · 버전 · 해시 검증 기반 오프라인 업데이트"
                    onClick={() => scrollTo(updateRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_update.png" alt="오프라인 업데이트" />}
                />
                <OverviewCard
                    icon={DatabaseIcon}
                    color={C}
                    title="데이터 보호 · 백업"
                    description="봉투 암호화 및 검증된 백업 기반 로컬 데이터 보호"
                    onClick={() => scrollTo(dataRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_data.png" alt="데이터 보호 · 백업" />}
                />
                <OverviewCard
                    icon={ShieldIcon}
                    color={C}
                    title="사이버보안 시험성적서"
                    description="KS X IEC 62443-4-2 35개 항목 기반 사이버보안 시험성적서"
                    onClick={() => scrollTo(securityRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_security.png" alt="사이버보안 시험성적서" />}
                />
                <OverviewCard
                    icon={AdminLayoutIcon}
                    color={C}
                    title="관리자 웹 · AI 노트"
                    description="웹 기반 환자 · 기기 · 훈련 관리 및 음성 전사"
                    onClick={() => scrollTo(adminRef)}
                    preview={<img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_admin.png" alt="관리자 웹 · AI 노트" />}
                />
            </OverviewGrid>

            {/* 시스템 아키텍처 */}
            <div ref={systemRef} className="pt-20">
                <SectionTitle>시스템 아키텍처</SectionTitle>
                <div className="flex flex-col gap-6">
                    <DiagramPanel title="폐쇄망 설치형 컨테이너 아키텍처">
                        <img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_sys_origin.png" alt="CHEEU. Forest N 시스템 아키텍처" />
                    </DiagramPanel>
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="폐쇄망 런타임 구성" bullets={["설치 파일 내 이미지만 사용", "DB · 캐시 외부 비노출", "기기별 비밀값 생성 · 잠금", "비밀값 누락 시 기동 차단"]} />
                        <TaskCard index={2} color={C} title="폐쇄망 TLS 구성" bullets={["설치 시 사설 인증서 등록", "IP 변경 시 인증서 재발급", "VR 기기용 평문 경로 최소화"]} />
                        <TaskCard index={3} color={C} title="실행 시 자동 점검" bullets={["설정 · 이미지 해시 검증", "인증서 재발급 · 환경 점검", "백업 후 서비스 기동"]} />
                    </div>
                </div>
            </div>

            {/* 빌드 파이프라인 */}
            <div ref={buildRef} className="pt-20">
                <SectionTitle>빌드 · 패키징</SectionTitle>
                <div className="flex flex-col gap-6">
                    <DiagramPanel title="설치 파일 빌드 · 서명 · 오프라인 반입">
                        <img className="w-full object-contain" src="/assets/portfolio/cheeu/cheeu_update_origin.png" alt="CHEEU. Forest N 빌드 · 배포 흐름" />
                    </DiagramPanel>
                    <FactGrid
                        color={C}
                        facts={[
                            { value: "1.2 GB", label: "이미지 · 런타임 · 선행 구성요소 포함 설치 파일" },
                            { value: "15~20분", label: "전체 빌드 · 설치 파일 단독 약 6분" },
                            { value: "22항목", label: "빌드 전 회귀 테스트" },
                            { value: "5개", label: "산출물 및 해시 목록" },
                        ]}
                    />
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="빌드 진입점 단일화" bullets={["분리된 빌드 스크립트 통합", "단계별 검증 삽입", "설치 파일 단독 · 재검증 옵션"]} />
                        <TaskCard index={2} color={C} title="빌드 자동 검증" bullets={["빌드 도구 · 인증서 지문 사전 확인", "서명 · 버전 · 태그 사후 검증", "산출물 해시 출력"]} />
                        <TaskCard index={3} color={C} title="SOUP · 라이선스 관리" bullets={["베이스 이미지 버전 고정", "고지문 · 부품 목록 동봉", "라이선스 이슈 식별 · 기록"]} />
                    </div>
                </div>
            </div>

            {/* 업데이트 · 무결성 */}
            <div ref={updateRef} className="pt-20">
                <SectionTitle>오프라인 업데이트</SectionTitle>
                <div className="flex flex-col gap-6">
                    <DiagramPanel title="서명 · 버전 · 해시 3단계 검증 및 자동 롤백">
                        <CheeuUpdateArch />
                    </DiagramPanel>
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="설치 · 갱신 경로 분리" bullets={["신규 설치 · 갱신 파일 분리", "다음 실행 시 검증 후 적용"]} />
                        <TaskCard index={2} color={C} title="설치 상태 단일 관리" bullets={["버전 · 빌드 · 경로 통합 기록", "적용 · 롤백 이력 추적"]} />
                        <TaskCard index={3} color={C} title="위변조 회귀 테스트" bullets={["변조 · 타 서명 · 무서명 파일 거부", "시스템 명령 절대 경로 호출"]} />
                    </div>
                </div>
            </div>

            {/* 데이터 보호 */}
            <div ref={dataRef} className="pt-20">
                <SectionTitle>데이터 보호 · 백업</SectionTitle>
                <div className="flex flex-col gap-6">
                    <DiagramPanel title="봉투 암호화 · 검증된 백업">
                        <CheeuDataArch />
                    </DiagramPanel>
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="봉투 암호화" bullets={["상위 키 기반 데이터 키 보호", "환자 정보 저장 시 자동 암호화", "VR 기기 전송 시 마스킹"]} />
                        <TaskCard index={2} color={C} title="검증된 백업" bullets={["실행 시 자동 덤프 생성", "복원 가능 여부 검증", "하루 1개 · 7일치 보관"]} />
                        <TaskCard index={3} color={C} title="손상 감지 · 복구" bullets={["손상 시점 안내 · 동의 후 복구", "DB 장애 시 감사로그 파일 기록"]} />
                    </div>
                </div>
            </div>

            {/* 사이버보안 */}
            <div ref={securityRef} className="pt-20">
                <SectionTitle>사이버보안 시험성적서</SectionTitle>
                <div className="flex flex-col gap-6">
                    <FactGrid
                        color={C}
                        facts={[
                            { value: "27 / 35", label: "적용 항목 · 8개 해당 없음" },
                            { value: "6개 영역", label: "KS X IEC 62443-4-2 기준" },
                            { value: "v2.0.0", label: "중대한 변경허가 신청 · 2026.11" },
                            { value: "자체 작성", label: "시험성적서 · 설치환경 테스트 절차" },
                        ]}
                    />
                    <DiagramPanel title="KS X IEC 62443-4-2 영역별 적용" desc="35개 항목 중 27개 적용 · 악성코드 · 물리 변조 · 부팅 · DoS 등 8개는 폐쇄망 설치형 구조상 해당 없음">
                        <SecurityAreaGrid color={C} areas={securityAreas} />
                    </DiagramPanel>
                    <DiagramPanel title="시험성적서 발췌" desc="MAI-CSIC-CH(v2.0.0) · 항목별 요구사항 · 시험기준 · 시험방법 · 결과">
                        <div className="grid grid-cols-3 items-start gap-4 m:grid-cols-1">
                            {reportPages.map((p) => (
                                <figure key={p.src} className="flex flex-col gap-2">
                                    <img className="w-full rounded-lg border border-[#ededeb]" src={p.src} alt={p.alt} />
                                    <figcaption className="text-center text-[12px] text-[#787774]">{p.alt}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </DiagramPanel>
                </div>
            </div>

            {/* 관리자 웹 */}
            <div ref={adminRef} className="pt-20">
                <SectionTitle>관리자 웹 · AI 노트</SectionTitle>
                <div className="flex gap-6 m:flex-col">
                    <div className="w-3/5 m:w-full">
                        <DiagramPanel title="환자 · 기기 · 훈련 관리" desc="기기 페어링 · 훈련 세션 실시간 제어 · 결과 조회 · 비식별 인쇄 리포트">
                            <img className="w-full object-contain" src="/assets/portfolio/cheeu/login.png" alt="CHEEU. Forest N 로그인" />
                        </DiagramPanel>
                    </div>
                    <div className="w-2/5 m:w-full flex">
                        <TaskCard index={1} color={C} title="오프라인 음성 전사" className="w-full">
                            <div className="mt-4 flex flex-col gap-4">
                                <ArchDiagram
                                    color={C}
                                    groups={[
                                        { nodes: [{ label: "VR 녹음", tone: "dark" }] },
                                        { nodes: [{ label: "기기 내 전사", tone: "brand" }] },
                                        { nodes: [{ label: "암호화 저장", tone: "soft" }] },
                                    ]}
                                />
                                <ul className="text-[#191918] text-base list-disc pl-5 space-y-1 break-keep">
                                    <li>기기 내 오프라인 음성 변환</li>
                                    <li>전사 실패 시 원본 음성 보존</li>
                                    <li>외부 전송 없는 개인정보 보호</li>
                                </ul>
                            </div>
                        </TaskCard>
                    </div>
                </div>
            </div>

            <div className="pt-16">
                <p className="text-[13px] text-gray-400 break-keep">
                    본 제품에 관한 모든 저작권·기술 및 지식재산권은 주식회사 마인즈에이아이에 귀속됩니다. 상세 구조나 취약점이 드러나지 않도록 포괄적으로 작성했습니다.
                </p>
            </div>
        </div>
    );
}
