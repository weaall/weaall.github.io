import { CheckList, FactGrid, FeatureRow, SectionTitle } from "@/features/portfolio/components";

/**
 * QUGO 상세 — qugo_be_api · qugo_fe_web 저장소(README · docs · 배포 설정)에서 확인한 사실만 쓴다.
 * '진단' 대신 평가 · 응답 · 분석으로 쓴다. 화면은 예시 데이터 캡처다.
 */

const C = "#2c3853";
const Q = "/assets/portfolio/qugo/";
const S = "/assets/stack/";

const facts = [
    { value: "43문항", label: "KOSS 직무스트레스 문진 (단축형 26문항)" },
    { value: "약 20종", label: "무료 셀프 평가 · 유료 상세 리포트" },
    { value: "6종", label: "관리자 권한 (기업 · 지부 · 상담 · 검수 …)" },
    { value: "87개", label: "Prisma 데이터 모델" },
];

/** 요청이 서버에 닿기까지 — 배포 설정(Caddyfile · docker-compose)의 실제 순서 */
const edge = [
    { n: "CrowdSec", d: "악성 IP 차단", i: "" },
    { n: "Rate limit", d: "IP별 요청 제한", i: "" },
    { n: "Coraza WAF", d: "OWASP CRS 룰", i: "" },
    { n: "Caddy", d: "HTTPS · 리버스 프록시", i: "caddy" },
];
const apps = [
    { n: "Next.js", d: "응답 · 결과지 · 대시보드", i: "nextdotjs" },
    { n: "NestJS", d: "API · 스케줄러", i: "nestjs" },
    { n: "PostgreSQL", d: "Prisma", i: "postgresql" },
    { n: "Redis", d: "캐시 · 요청 제한 저장소", i: "redis" },
];

function Node({ n, d, i }: { n: string; d: string; i: string }) {
    return (
        <div className="flex items-center gap-2.5 rounded-lg border border-[#ecebe9] bg-white px-3 py-2.5">
            {i ? <img src={`${S}${i}.svg`} alt="" className="h-5 w-5 object-contain" /> : <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: C }} />}
            <span className="flex min-w-0 flex-col">
                <span className="text-[14px] font-semibold text-black/90">{n}</span>
                <span className="break-keep text-[12px] text-black/50">{d}</span>
            </span>
        </div>
    );
}

function InfraDiagram() {
    return (
        <div className="flex flex-col gap-3 text-left">
            <p className="text-[12px] font-semibold text-black/50">GCP Compute Engine (서울) · Docker Compose</p>
            <div className="rounded-lg bg-[#f6f5f4] p-3">
                <p className="mb-2 text-[12px] font-medium text-black/60">1. 경계 — 요청이 들어오는 순서</p>
                <div className="grid grid-cols-4 gap-2 m:grid-cols-2">
                    {edge.map((e) => (
                        <Node key={e.n} {...e} />
                    ))}
                </div>
            </div>
            <div className="rounded-lg bg-[#f6f5f4] p-3">
                <p className="mb-2 text-[12px] font-medium text-black/60">2. 애플리케이션 · 데이터</p>
                <div className="grid grid-cols-2 gap-2">
                    {apps.map((e) => (
                        <Node key={e.n} {...e} />
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-dashed border-[#d9d8d5] px-3 py-2.5 text-[12px] text-black/60">
                <img src={`${S}githubactions.svg`} alt="" className="h-4 w-4" />
                <span className="break-keep">GitHub Actions — 타입 검사 · 린트 · 테스트 · npm audit → GHCR 이미지 → VM 배포</span>
            </div>
        </div>
    );
}

const security = [
    { t: "필드 단위 암호화", d: "개인정보 컬럼을 AES-256-GCM 으로 암호화하고, 키 버전을 붙여 회전할 수 있게 했습니다. 검색은 HMAC 해시 색인으로 합니다." },
    { t: "동의 기반 가명 처리", d: "분석용 데이터는 별도 가명 테이블에 동의한 경우만 쌓고, 철회 · 보관 기한(5년) 파기를 지원합니다." },
    { t: "WAF · 침입 차단", d: "Caddy 앞단에서 CrowdSec 으로 악성 IP 를 막고, Coraza WAF(OWASP CRS)로 요청을 검사합니다." },
    { t: "요청 제한", d: "Caddy 의 IP별 제한과 Redis 기반 NestJS Throttler 를 함께 둡니다. 로그인 경로는 더 엄격하게 제한합니다." },
    { t: "감사 로그", d: "API 호출, 관리자 로그인, 상담 기록 열람을 각각 남깁니다. 접근 로그에서는 토큰 · 쿠키 · 쿼리스트링을 지웁니다." },
    { t: "백업 · 운영 절차", d: "매일 DB 를 백업해 14일 보관하고 복구를 점검합니다. 침해 대응 · 보관 기간 · 정보주체 요청 절차를 문서로 둡니다." },
];

export function QugoSections() {
    return (
        <div className="flex w-full flex-col gap-32 m:gap-20">
            <section>
                <SectionTitle center>한눈에 보기</SectionTitle>
                <FactGrid facts={facts} color={C} />
            </section>

            <FeatureRow
                label="응답자"
                title="휴대폰으로 답하고, 바로 결과지를 받는다"
                desc="링크를 받은 직원이 등록 후 문진에 답하면 점수 계산과 결과지가 바로 만들어집니다. KOSS · K-ELS 등 약 25개 척도의 점수 계산 로직을 서버에 두었습니다."
                color={C}
                points={[
                    { title: "문진 응답", items: ["문항 하나씩 넘기는 모바일 화면, 진행률 표시", "기업 회차 문진과 공개 셀프 평가를 같은 흐름으로"] },
                    { title: "결과지", items: ["종합 점수 · 영역별 점수 · 참고치 비교", "유료 상세 리포트는 토스페이먼츠 결제 후 열람"] },
                ]}
                visual={
                    <div className="grid grid-cols-2 gap-3">
                        <img className="w-full rounded-lg border border-[#ecebe9]" src={Q + "survey-scale.webp"} alt="QUGO 문진 응답 화면" />
                        <div className="h-full max-h-[34rem] overflow-hidden rounded-lg border border-[#ecebe9]">
                            <img className="w-full" src={Q + "report-phone-total.webp"} alt="QUGO 모바일 결과지" />
                        </div>
                    </div>
                }
            />

            <FeatureRow
                reverse
                label="기업 담당자"
                title="회차 · 부서별 현황과 기업 종합 리포트"
                desc="기업 담당자는 대시보드에서 미완료 인원을 확인하고 리마인드를 보냅니다. 회차가 끝나면 기업 종합 리포트를 요청해 PDF 로 받습니다."
                color={C}
                points={[
                    { title: "대시보드", items: ["회차 생성 · 대상자 등록 · 부서 구조 관리", "자동 리마인드 스케줄러(문자 · 메일)", "결과 열람 범위 설정, 개인 결과 열람 기록"] },
                    { title: "기업 리포트", items: ["5페이지 구성의 기업 종합 리포트 PDF", "집계 숫자만 Claude API 에 보내 조직 제언 초안을 받는 시험판(관리자 미리보기 전용)", "외부 연동용 기업 API 키 발급"] },
                ]}
                visual={<img className="w-full rounded-lg border border-[#ecebe9]" src={Q + "report-company-v3-p1.webp"} alt="QUGO 기업 종합 리포트 표지 (예시 기업)" />}
            />

            <FeatureRow
                label="인프라"
                title="VM 한 대 위에 겹겹이 쌓은 경계"
                desc="비용을 줄이려고 GCP VM 한 대에 Docker Compose 로 올렸습니다. 대신 요청이 앱에 닿기 전에 차단 · 제한 · 검사를 차례로 거치게 했습니다."
                color={C}
                points={[
                    { title: "배포", items: ["GitHub Actions 로 검사 후 GHCR 이미지 빌드 · VM 배포", "pino 로그 일 단위 회전, 서버 오류는 Slack 알림"] },
                ]}
                visual={<InfraDiagram />}
            />

            <section>
                <p className="text-center text-[14px] font-semibold" style={{ color: C }}>
                    보안 · 개인정보
                </p>
                <SectionTitle center className="mt-2">민감한 응답을 다루는 만큼</SectionTitle>
                <CheckList items={security} color={C} />
            </section>
        </div>
    );
}
