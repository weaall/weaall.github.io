"use client";

import { useRef } from "react";
import { AdminLayoutIcon, DatabaseIcon, PackageIcon, PipelineIcon, ShieldIcon } from "@/components/ui/icons/PortfolioIcons";
import {
    DiagramPanel,
    FactGrid,
    FlowIcon,
    IconRow,
    LinkCard,
    OverviewCard,
    OverviewGrid,
    ScreenRow,
    ScreenSwitcher,
    SectionTitle,
    SecurityArea,
    SecurityAreaGrid,
    TaskCard,
} from "@/features/portfolio/components";
import { InfraDemo } from "@/components/home/InfraDemo";
import { CheeuDataArch, CheeuUpdateArch } from "./CheeuArch";
import { CHEEU_DEMO } from "./cheeuDemo";

const C = "#2f7d46";
const img = (name: string) => `/assets/portfolio/cheeu/${name}`;
const stack = (name: string) => `/assets/stack/${name}.svg`;

/* ---------------- 다이어그램 데이터 ---------------- */

/** 노트북 한 대에서 도는 구성요소 */
const runtimeStack: FlowIcon[] = [
    { src: stack("docker"), label: "Rancher Desktop", sub: "WSL2 컨테이너 런타임" },
    { src: stack("nginx"), label: "Nginx", sub: "TLS · 정적 리소스" },
    { src: stack("react"), label: "React 19", sub: "관리자 웹" },
    { src: stack("nestjs"), label: "NestJS 11", sub: "API 서버" },
    { src: stack("postgresql"), label: "PostgreSQL 16", sub: "진료 데이터" },
    { src: stack("redis"), label: "Redis 7.4", sub: "토큰 · 세션" },
    { src: stack("prisma"), label: "Prisma", sub: "ORM · 스키마" },
    { src: stack("socketdotio"), label: "Socket.IO", sub: "VR 실시간 제어" },
];

/** VR 훈련 화면 — 사용설명서(VR사용자용) v2.0.0 에서 발췌, 모두 656×369 */
const vrShots = [
    { src: img("vr/01.png"), label: "본인 확인" },
    { src: img("vr/02.png"), label: "이론 강의" },
    { src: img("vr/03.png"), label: "마음챙김" },
    { src: img("vr/04.png"), label: "녹음 답변" },
    { src: img("vr/05.png"), label: "대인관계" },
    { src: img("vr/06.png"), label: "퀴즈" },
    { src: img("vr/07.png"), label: "이완하기" },
    { src: img("vr/08.png"), label: "완료" },
];

/** 관리자 화면 — 사용설명서(관리자용) v2.0.0 에서 발췌, 모두 1180×600(ScreenSwitcher 가 겹쳐 그린다) */
const dashShots = [
    { src: img("dashboard/patients.png"), label: "환자 관리" },
    { src: img("dashboard/progress.png"), label: "훈련 진행 현황" },
    { src: img("dashboard/session.png"), label: "회기 결과지" },
    { src: img("dashboard/summary.png"), label: "종합 결과" },
];

// MAI-CSIC-CH(v2.0.0) 시험성적서 항목별 판정 기준
const securityAreas: SecurityArea[] = [
    { code: "IA", name: "식별 · 인증", total: 8, na: 0, keys: ["관리자 · 사용자 · 기기 인증", "실패 잠금"] },
    { code: "UC", name: "사용 통제", total: 7, na: 0, keys: ["역할별 권한", "유휴 잠금", "감사기록"] },
    { code: "SI", name: "시스템 무결성", total: 11, na: 5, keys: ["서명 · 해시 검증", "다운그레이드 차단", "롤백"] },
    { code: "DC", name: "데이터 기밀성", total: 3, na: 0, keys: ["TLS", "저장 데이터 암호화", "비식별화"] },
    { code: "TRE", name: "적시 대응", total: 1, na: 0, keys: ["감사로그 접근 제한"] },
    { code: "RA", name: "자원 가용성", total: 5, na: 3, keys: ["검증된 백업", "복구 · 재구성"] },
];

/** 시험성적서 발췌 — 항목별 요구사항 · 시험방법 · 결과 페이지 */
const reportItems = [
    {
        code: "IA-01",
        title: "사용자 식별 및 인증",
        src: img("csic_ia01.png"),
        points: [
            { title: "역할별 인증", items: ["관리자 · 치료사 계정 로그인", "VR 기기는 기기 키로 별도 인증"] },
            { title: "세션 통제", items: ["토큰 화이트리스트로 즉시 무효화", "반복 실패 시 계정 잠금"] },
        ],
    },
    {
        code: "SI-09",
        title: "업데이트 진본성 · 무결성",
        src: img("csic_si09.png"),
        points: [
            { title: "서명 검증", items: ["Authenticode 서명 확인", "서명자 지문 고정"] },
            { title: "버전 · 해시", items: ["다운그레이드 차단", "SHA-256 불일치 시 자동 롤백"] },
        ],
    },
    {
        code: "RA-02",
        title: "의료기기 백업",
        src: img("csic_ra02.png"),
        points: [
            { title: "자동 백업", items: ["실행 시 덤프 생성", "하루 1개 · 7일치 보관"] },
            { title: "복원 검증", items: ["덤프 목록 검사로 복원 가능 여부 확인", "손상 감지 시 동의 후 복구"] },
        ],
    },
];

/* ---------------- 컴포넌트 ---------------- */

export function CheeuSections() {
    const systemRef = useRef<HTMLDivElement>(null);
    const buildRef = useRef<HTMLDivElement>(null);
    const updateRef = useRef<HTMLDivElement>(null);
    const dataRef = useRef<HTMLDivElement>(null);
    const userRef = useRef<HTMLDivElement>(null);
    const adminRef = useRef<HTMLDivElement>(null);
    const securityRef = useRef<HTMLDivElement>(null);
    const licenseRef = useRef<HTMLDivElement>(null);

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
                    preview={<img className="w-full object-contain" src={img("cheeu_sys.png")} alt="시스템 아키텍처" />}
                />
                <OverviewCard
                    icon={PipelineIcon}
                    color={C}
                    title="빌드 · 패키징"
                    description="단일 명령 기반 설치 파일 빌드 · 서명 자동화"
                    onClick={() => scrollTo(buildRef)}
                    preview={<img className="w-full object-contain" src={img("cheeu_build.png")} alt="빌드 · 패키징" />}
                />
                <OverviewCard
                    icon={ShieldIcon}
                    color={C}
                    title="오프라인 업데이트"
                    description="서명 · 버전 · 해시 검증 기반 오프라인 업데이트"
                    onClick={() => scrollTo(updateRef)}
                    preview={<img className="w-full object-contain" src={img("cheeu_update.png")} alt="오프라인 업데이트" />}
                />
                <OverviewCard
                    icon={DatabaseIcon}
                    color={C}
                    title="데이터 보호 · 백업"
                    description="봉투 암호화 및 검증된 백업 기반 로컬 데이터 보호"
                    onClick={() => scrollTo(dataRef)}
                    preview={<img className="w-full object-contain" src={img("cheeu_data.png")} alt="데이터 보호 · 백업" />}
                />
                <OverviewCard
                    icon={AdminLayoutIcon}
                    color={C}
                    title="관리자 대시보드"
                    description="환자 · 기기 · 훈련 관리 및 회기별 결과지"
                    onClick={() => scrollTo(adminRef)}
                    preview={<img className="w-full object-contain" src={img("cheeu_admin.png")} alt="관리자 대시보드" />}
                />
                <OverviewCard
                    icon={ShieldIcon}
                    color={C}
                    title="사이버보안 시험성적서"
                    description="KS X IEC 62443-4-2 35개 항목 기반 사이버보안 시험성적서"
                    onClick={() => scrollTo(securityRef)}
                    preview={<img className="w-full object-contain" src={img("cheeu_security.png")} alt="사이버보안 시험성적서" />}
                />
            </OverviewGrid>

            {/* 시스템 아키텍처 */}
            <div ref={systemRef} className="pt-20">
                <SectionTitle>시스템 아키텍처</SectionTitle>
                <div className="flex flex-col gap-6">
                    <InfraDemo demo={CHEEU_DEMO} />
                    <DiagramPanel title="노트북 한 대에서 도는 구성요소">
                        <IconRow items={runtimeStack} color={C} />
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
                    <DiagramPanel title="설치 파일 빌드 · 서명 · 검증">
                        <img className="w-full object-contain" src={img("cheeu_build_origin.png")} alt="CHEEU. Forest N 빌드 파이프라인" />
                    </DiagramPanel>
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="빌드 진입점 단일화" bullets={["분리된 빌드 스크립트 통합", "단계별 검증 삽입", "설치 파일 단독 · 재검증 옵션"]} />
                        <TaskCard index={2} color={C} title="빌드 자동 검증" bullets={["빌드 도구 · 인증서 지문 사전 확인", "서명 · 버전 · 태그 사후 검증", "산출물 해시 출력"]} />
                        <TaskCard index={3} color={C} title="SOUP · 라이선스 관리" bullets={["베이스 이미지 버전 고정", "SBOM 생성 · 취약점 점검", "고지문 · 부품 목록 동봉"]} />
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
                    <LinkCard color={C} href="/post/cheeu-offline-update" tag="사례" title="인터넷 없는 병원 PC에서 업데이트를 믿는 법" desc="폐쇄망에서 서명 Valid 판정이 정상 업데이트를 막는 이유 · 지문 고정 · 3단 검증 · 자동 롤백" />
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

            {/* VR 사용자 레이아웃 */}
            <div ref={userRef} className="pt-20">
                <SectionTitle>VR 훈련 화면</SectionTitle>
                <ScreenRow shots={vrShots} cols={4} framed />
            </div>

            {/* 관리자 대시보드 */}
            <div ref={adminRef} className="pt-20">
                <SectionTitle>관리자 대시보드</SectionTitle>
                <div className="flex flex-col gap-6">
                    <ScreenSwitcher shots={dashShots} color={C} />
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="실시간 진행 현황" bullets={["SSE 로 VR 훈련 진행률 실시간 반영", "콜백 고정으로 재연결 폭주 제거", "재연결 시 최신 토큰 · 지연 재시도"]} />
                        <TaskCard index={2} color={C} title="결과지 인쇄 · 비식별" bullets={["회기 · 종합 결과 그래프 시각화", "인쇄 시 성명 마스킹 · 관리번호만 표기", "기기 밖으로 나가는 문서 가명처리"]} />
                        <TaskCard index={3} color={C} title="세션 보호 · 화면 테스트" bullets={["무입력 시간 기준 유휴 세션 잠금", "역할별 라우트 보호", "관리 · 결과지 흐름 MSW 통합 테스트"]} />
                    </div>
                    <LinkCard color={C} href="/post/cheeu-sse-reconnect" tag="사례" title="SSE 재연결 폭주와 토큰 만료 후 영구 단절 고치기" desc="렌더와 연결 수명을 분리한 React SSE 구독 훅 · 원인 3가지와 해결 · 테스트" />
                </div>
            </div>

            {/* 사이버보안 */}
            <div ref={securityRef} className="pt-20">
                <SectionTitle>사이버보안</SectionTitle>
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
                    <DiagramPanel title="시험성적서 발췌" desc="MAI-CSIC-CH(v2.0.0) · 항목별 요구사항 · 시험방법 · 결과">
                        <div className="grid grid-cols-3 gap-5 m:grid-cols-1">
                            {reportItems.map((r) => (
                                <div key={r.code} className="flex flex-col overflow-hidden rounded-xl border border-[#ececea] bg-white">
                                    <div className="h-[220px] overflow-hidden border-b border-[#ececea] bg-[#f6f5f4] px-4 pt-4">
                                        <img className="w-full rounded-t-md shadow-sm" src={r.src} alt={`${r.code} ${r.title}`} />
                                    </div>
                                    <div className="flex flex-col gap-2 p-5">
                                        <span className="text-xs font-semibold" style={{ color: C }}>
                                            {r.code}
                                        </span>
                                        <h3 className="text-[17px] font-bold tracking-[-0.01em] text-black/90">{r.title}</h3>
                                        <ul className="flex flex-col gap-1">
                                            {r.points.flatMap((p) => p.items).map((it) => (
                                                <li key={it} className="break-keep text-[14px] leading-[1.5] text-black/65">
                                                    · {it}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </DiagramPanel>
                </div>
                <div className="mt-6">
                    <LinkCard color={C} href="/post/chiyu-forest-security" tag="시험성적서" title="치유포레스트 사이버보안 시험성적서" desc="35개 항목별 요구사항 · 판정 · 구현 요약" />
                </div>
            </div>

            {/* 인허가 */}
            <div ref={licenseRef} className="pt-20">
                <SectionTitle>인허가</SectionTitle>
                <div className="flex flex-col gap-6">
                    <FactGrid
                        color={C}
                        facts={[
                            { value: "품목허가", label: "D 제허 26-6호 · 2026.02" },
                            { value: "혁신의료기기", label: "통합-일반 제78호" },
                            { value: "경미한 변경", label: "2026.05 · 2026.07 반영" },
                            { value: "v2.0.0", label: "중대한 변경허가 심사 중" },
                        ]}
                    />
                    <div className="grid grid-cols-3 gap-6 m:grid-cols-1">
                        <TaskCard index={1} color={C} title="사이버보안 시험성적서" bullets={["35개 항목 판정 · 시험방법 정리", "설치환경 테스트 절차 작성"]} />
                        <TaskCard index={2} color={C} title="구성요소 · 구조 문서" bullets={["부분품 및 구성요소 모듈표", "설치 관리자 변경 반영", "변경 전후 대비표"]} />
                        <TaskCard index={3} color={C} title="SOUP · SBOM 관리" bullets={["CycloneDX SBOM 생성", "OSV · NVD 취약점 점검", "오픈소스 라이선스 고지"]} />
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
