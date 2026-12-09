/**
 * 소개 — 인프라와 사이버보안까지 맡는 풀스택 개발자.
 * 노션 페이지 구조: 가운데 히어로 → 하는 일 → 이력(기간별) → 기술(분야별) → 글 → CTA. 섹션은 굵은 구분선 + 번호로 나눈다.
 * 내용은 포트폴리오 상세 · 아키텍처 그림 · QUGO 저장소 확인 내용 · 블로그 글에 있는 사실만 쓴다(QUGO 는 '진단' 대신 평가 · 응답 · 분석으로 쓴다).
 */
import { Logo } from "@/components/logo/Logo";
import { Face } from "@/components/home/StackOrbit";

const H2 = "break-keep text-[2.625rem] font-bold leading-[3rem] tracking-[-0.09375rem] text-black/95 m:text-[2rem] m:leading-tight";

const ROLES = [
    {
        t: "인프라",
        d: "AWS 서버리스, Google Cloud VM, 네이버 클라우드 쿠버네티스, 인터넷 없는 폐쇄망 설치형까지 **서비스에 맞는 구조를 고르고 직접 운영**합니다.",
    },
    {
        t: "사이버보안",
        d: "WAF, 런타임 탐지, 봉투 암호화, 서명 검증 배포처럼 **보안 요구사항을 인프라 구조로 풀고**, **시험성적서로 근거**를 남깁니다.",
    },
    {
        t: "백엔드",
        d: "역할별 모듈로 나눈 NestJS API, 큐 · 소켓 기반 비동기 처리, PDF 렌더링 분리처럼 **부하와 책임을 나누는 설계**를 합니다.",
    },
    {
        t: "프론트엔드",
        d: "수검자 설문 앱과 병원 · B2B 관리자 콘솔을 만들고, 인앱 브라우저 · 다국어 · 재진입 같은 **실제 사용 환경**을 챙깁니다.",
    },
];

type Project = { name: string; logo?: string; period?: string; what: string; did: string[]; href: string };

const COMPANY: Project[] = [
    {
        name: "Minds. NAVI AI",
        period: "2026.07 – 2026.12",
        logo: "/assets/portfolio/medsec/mnai-mark.png",
        what: "AI 우울 판정 보조 클라우드 서비스",
        did: [
            "**네이버 클라우드 NKS** 인프라 · **ArgoCD GitOps** 구축",
            "ModSecurity WAF · Falco · Prometheus · Loki · Grafana",
            "**KMS 봉투 암호화** · **GPG 서명 검증 배포** · ClamAV",
            "**사이버보안 구현 및 시험성적서 작성**",
        ],
        href: "/portfolio/mnai",
    },
    {
        name: "CHEEU. Forest N",
        period: "2026.04 – 2026.07",
        logo: "/assets/portfolio/medsec/cheeu-logo.png",
        what: "폐쇄망 설치형 VR 훈련 프로그램",
        did: ["**폐쇄망 컨테이너 런타임** · 사설 인증서 TLS", "서명 · 버전 · 해시 검증 업데이트와 **자동 롤백**", "봉투 암호화 · 복원 검증 백업", "**사이버보안 구현 및 시험성적서 작성**"],
        href: "/portfolio/cheeu",
    },
    {
        name: "바라봄 CE",
        period: "2026.02 – 2026.04",
        logo: "/assets/portfolio/medsec/varabom-logo.png",
        what: "PC 설치형 VR 인지기능 훈련",
        did: ["인증 · 감사로그 · 암호화 · 업데이트 절차 구현", "**사이버보안 구현 및 시험성적서 작성**"],
        href: "/post/varabom-ce-security",
    },
    {
        name: "Minds. NAVI",
        period: "2025.09 – 2026.02",
        logo: "/assets/portfolio/minds-navi/minds-navi-logo.png",
        what: "정신건강 분석평가 B2B2C 서비스",
        did: ["Google Cloud VM · **Cloud Run PDF 렌더러 분리**", "NestJS 역할별 모듈 API · 3계층 B2B 권한", "GitHub Actions **키 파일 없는 배포 자동화**"],
        href: "/portfolio/mindsnavi",
    },
    {
        name: "PROVE Lite",
        period: "2025.04 – 2025.08",
        logo: "/assets/portfolio/prove-lite/prove_l_logo.png",
        what: "자가 설문 심리지표 평가 서비스",
        did: ["**AWS 서버리스 전환** (Amplify · AppSync · Lambda)", "**CloudFormation** · GitLab CI/CD 배포 자동화", "Next.js 모노레포 · Puppeteer 결과지 · Cron 알림"],
        href: "/portfolio/provelite",
    },
];

const PERSONAL: Project[] = [
    {
        name: "QUGO",
        logo: "/assets/qugo-logo.png",
        period: "2026.08 – 현재",
        what: "기업 마음건강 문진 플랫폼 · 응답 · 결과지 · 기업 리포트 · 상담 연계",
        did: [
            "NestJS · Prisma · PostgreSQL API, JWT 인증, Redis 캐시",
            "Next.js 문진 응답 · 개인 결과지 · 기업 리포트 · 관리자 대시보드",
            "**Docker Compose · Caddy** 리버스 프록시 운영, DB 백업",
            "**CrowdSec** 연동, **가명 처리한 분석용 DB 분리**",
        ],
        href: "https://qugo.kr",
    },
    {
        name: "WeHub",
        logo: "/assets/weaall-ui.png",
        period: "2024.01 – 현재",
        what: "기술 블로그와 포트폴리오",
        did: ["Next.js 정적 사이트 · GitHub Pages", "**노션식 블록 에디터**를 직접 만들어 MDX로 글 작성"],
        href: "/post",
    },
];

/** 기간별 이력 — 최근부터. 마인즈에이아이 이전 이력은 예전 소개 슬라이드(aboutme.png) 기준 */
const HISTORY: { period: string; org: string; role?: string; projects?: Project[]; note?: string[] }[] = [
    { period: "2025.04 – 현재", org: "마인즈에이아이", role: "풀스택 · 인프라 · 사이버보안", projects: COMPANY },
    { period: "2024.01 – 현재", org: "개인 프로젝트", projects: PERSONAL },
    { period: "2023.09 – 2024.01", org: "엘리스 트랙", role: "SW 엔지니어 트랙 7기", note: ["프론트엔드 · 백엔드 · DevOps 과정"] },
    { period: "2023.08 – 2024.02", org: "라마다 태백 (신원리조트)", role: "웹 퍼블리싱 · 데이터 관리", note: ["**PHP · MySQL** 기반 웹 서비스 운영 및 개선", "마케팅 데이터 관리"] },
    { period: "2020.10 – 2021.09", org: "1ICT", role: "고객 데이터 · 쿼리 관리", note: ["**MySQL** 기반 고객 데이터 관리", "하드웨어 서비스 제공"] },
];

/** 분야별 기술 — 인프라는 클라우드별 줄로 묶는다(어느 프로젝트에 썼는지는 적지 않는다). logo 가 없으면 글자 칩 */
const S = "/assets/stack/";
const NCP = "/assets/portfolio/mnai/ncp/";
type Chip = { n: string; logo?: string };
const STACK: { t: string; rows?: { label: string; logo?: string; items: Chip[] }[]; items?: Chip[] }[] = [
    {
        t: "Infra",
        rows: [
            {
                label: "AWS",
                logo: "/assets/mono/aws_mono.svg",
                items: [
                    { n: "Lambda", logo: S + "aws-AWSLambda.svg" },
                    { n: "Amplify", logo: S + "aws-AWSAmplify.svg" },
                    { n: "AppSync", logo: S + "aws-AWSAppSync.svg" },
                    { n: "Cognito", logo: S + "aws-AmazonCognito.svg" },
                    { n: "DynamoDB", logo: S + "aws-AmazonDynamoDB.svg" },
                    { n: "RDS", logo: S + "aws-AmazonRDS.svg" },
                    { n: "ElastiCache", logo: S + "aws-AmazonElastiCache.svg" },
                    { n: "S3", logo: S + "aws-AmazonSimpleStorageService.svg" },
                    { n: "CloudFront", logo: S + "aws-AmazonCloudFront.svg" },
                    { n: "Route 53", logo: S + "aws-AmazonRoute53.svg" },
                    { n: "EC2", logo: S + "aws-AmazonEC2.svg" },
                    { n: "ECS", logo: S + "aws-AmazonElasticContainerService.svg" },
                    { n: "ECR", logo: S + "aws-AmazonElasticContainerRegistry.svg" },
                    { n: "SES", logo: S + "aws-AmazonSimpleEmailService.svg" },
                    { n: "CloudFormation", logo: S + "aws-AWSCloudFormation.svg" },
                ],
            },
            {
                label: "Google Cloud",
                logo: S + "googlecloud.svg",
                items: [
                    { n: "Compute Engine", logo: S + "gcp-computeengine.svg" },
                    { n: "Cloud Run", logo: S + "gcp-cloudrun.svg" },
                    { n: "Cloud SQL", logo: S + "gcp-cloudsql.svg" },
                    { n: "Memorystore (Redis)", logo: S + "gcp-databases.svg" },
                    { n: "Cloud Storage", logo: S + "gcp-cloudstorage.svg" },
                    { n: "Cloud Load Balancing", logo: S + "gcp-networking.svg" },
                    { n: "Cloud DNS", logo: S + "gcp-networking.svg" },
                    { n: "VPC · Firewall", logo: S + "gcp-networking.svg" },
                    { n: "Artifact Registry", logo: S + "gcp-containers.svg" },
                    { n: "IAM · Workload Identity", logo: S + "gcp-securityidentity.svg" },
                    { n: "Secret Manager", logo: S + "gcp-securityidentity.svg" },
                    { n: "Cloud Logging · Monitoring", logo: S + "gcp-observability.svg" },
                    { n: "PM2", logo: S + "pm2.svg" },
                ],
            },
            {
                label: "Naver Cloud",
                logo: S + "naver.svg",
                items: [
                    { n: "Kubernetes Service", logo: NCP + "kubernetes-service.png" },
                    { n: "Container Registry", logo: NCP + "container-registry.png" },
                    { n: "Load Balancer", logo: NCP + "load-balancer.png" },
                    { n: "Cloud DB (MySQL · Redis)", logo: NCP + "cloud-db.png" },
                    { n: "Object Storage", logo: NCP + "object-storage.png" },
                    { n: "KMS", logo: NCP + "kms.png" },
                    { n: "Anti-DDoS", logo: NCP + "anti-ddos.png" },
                    { n: "ACG", logo: NCP + "acg.png" },
                ],
            },
            {
                label: "Container · Server",
                items: [
                    { n: "Kubernetes", logo: S + "kubernetes.svg" },
                    { n: "Docker", logo: S + "docker.svg" },
                    { n: "Nginx", logo: S + "nginx.svg" },
                    { n: "Caddy", logo: S + "caddy.svg" },
                    { n: "Ubuntu", logo: S + "ubuntu.svg" },
                    { n: "Kafka (Strimzi)", logo: S + "apachekafka.svg" },
                ],
            },
        ],
    },
    {
        t: "DevOps",
        items: [
            { n: "Argo CD", logo: S + "argo.svg" },
            { n: "GitHub Actions", logo: S + "githubactions.svg" },
            { n: "GitLab CI/CD", logo: S + "gitlab.svg" },
            { n: "Prometheus", logo: S + "prometheus.svg" },
            { n: "Grafana · Loki · Alloy", logo: S + "grafana.svg" },
        ],
    },
    {
        t: "Security",
        items: [
            { n: "ingress-nginx + ModSecurity WAF", logo: S + "nginx.svg" },
            { n: "Falco", logo: S + "falco.svg" },
            { n: "CrowdSec" },
            { n: "GPG 이미지 서명 검증", logo: S + "gnuprivacyguard.svg" },
            { n: "KMS 봉투 암호화", logo: NCP + "kms.png" },
            { n: "ClamAV" },
            { n: "SBOM · SOUP 관리" },
            { n: "KS X IEC 62443-4-2 시험성적서" },
        ],
    },
    {
        t: "Backend",
        items: [
            { n: "Node.js", logo: S + "nodedotjs.svg" },
            { n: "NestJS", logo: S + "nestjs.svg" },
            { n: "Express", logo: S + "express.svg" },
            { n: "Prisma", logo: S + "prisma.svg" },
            { n: "GraphQL", logo: S + "graphql.svg" },
            { n: "Socket.IO", logo: S + "socketdotio.svg" },
            { n: "Puppeteer", logo: S + "puppeteer.svg" },
            { n: "MySQL", logo: S + "mysql.svg" },
            { n: "PostgreSQL", logo: S + "postgresql.svg" },
            { n: "Redis", logo: S + "redis.svg" },
            { n: "MongoDB", logo: S + "mongodb.svg" },
            { n: "Python", logo: S + "python.svg" },
        ],
    },
    {
        t: "Frontend",
        items: [
            { n: "React", logo: S + "react.svg" },
            { n: "Next.js", logo: S + "nextdotjs.svg" },
            { n: "TypeScript", logo: S + "typescript.svg" },
            { n: "Vite", logo: S + "vite.svg" },
            { n: "Tailwind CSS", logo: S + "tailwindcss.svg" },
            { n: "Recoil", logo: S + "recoil.svg" },
            { n: "Zustand" },
            { n: "SWR", logo: S + "swr.svg" },
            { n: "Chart.js", logo: S + "chartdotjs.svg" },
            { n: "Storybook", logo: S + "storybook.svg" },
            { n: "Jest", logo: S + "jest.svg" },
        ],
    },
];

const POSTS = [
    { href: "/post/mnai-tta-cloud-test", t: "클라우드 SaMD 사이버보안 시험, 무엇을 어떻게 받았나" },
    { href: "/post/gp3-iops-setting", t: "람다를 이용한 AWS GP3 RDS 버퍼 자동화" },
    { href: "/post/redis-foam", t: "Redis 저장 방식과 효율" },
    { href: "/post/image-caching", t: "이미지 캐싱 그게 뭔데?" },
];

function ProjectRow({ p }: { p: Project }) {
    return (
        <li>
            <a
                href={p.href}
                {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group grid grid-cols-[14rem_1fr_auto] items-start gap-6 border-b border-[#ecebe9] py-6 transition-colors hover:bg-[#f9f9f8] m:grid-cols-1 m:gap-3"
            >
                <div className="flex items-center gap-3">
                    {p.logo && (
                        <span className="flex h-10 w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#ecebe9] bg-white">
                            <Logo src={p.logo} size={22} maxW={56} />
                        </span>
                    )}
                    <div className="flex flex-col">
                        <span className="text-[17px] font-bold text-black/90">{p.name}</span>
                        {p.period && <span className="text-[13px] tabular-nums text-black/45">{p.period}</span>}
                    </div>
                </div>
                <div className="flex flex-col gap-1.5">
                    <span className="break-keep text-[15px] font-semibold text-black/80">{p.what}</span>
                    <ul className="flex flex-col gap-1">
                        {p.did.map((d) => (
                            <li key={d} className="flex gap-2 break-keep text-[15px] leading-relaxed text-black/65">
                                <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-black/35" />
                                <span>
                                    <Marked text={d} />
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
                <span className="pt-2 text-black/35 transition-transform group-hover:translate-x-0.5 m:hidden">→</span>
            </a>
        </li>
    );
}

/** **강조** 부분을 굵게 + 색 밑줄(형광펜 아래쪽)로 */
function Marked({ text }: { text: string }) {
    return text.split("**").map((t, i) =>
        i % 2 ? (
            <b key={i} className="font-semibold text-black/85 [background:linear-gradient(transparent_62%,#cfe5fb_62%)]">
                {t}
            </b>
        ) : (
            t
        ),
    );
}

/** 섹션 머리 — 위에 굵은 구분선, 왼쪽에 번호 · 이름 */
function SectionHead({ n, label, title }: { n: string; label: string; title: string }) {
    return (
        <div className="border-t-2 border-black/85 pt-4">
            <p className="flex gap-3 text-[13px] font-semibold text-black/50">
                <span className="tabular-nums text-black/85">{n}</span>
                {label}
            </p>
            <h2 className={`mt-8 ${H2} m:mt-5`}>{title}</h2>
        </div>
    );
}

export default function Page() {
    return (
        <div className="mx-auto max-w-[1080px] px-6 pt-36 m:px-4 m:pt-28">
            {/* 히어로 */}
            <section className="flex flex-col items-center text-center">
                {/* 사진은 작게 · 밝은 컬러 · 홈 화면 가운데 안경 얼굴을 곁들여 딱딱하지 않게 */}
                <span className="relative">
                    <img
                        className="h-24 w-24 rounded-full object-cover shadow-[0_0_0_4px_#fff,0_0_0_5px_#ecebe9] m:h-20 m:w-20"
                        src="/assets/me-avatar.jpg"
                        alt="위동현"
                    />
                    <span className="absolute -bottom-1 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#191918] bg-white shadow-[0_0_0_3px_#fff]">
                        <Face className="h-7 w-7" />
                    </span>
                </span>
                <p className="mt-6 text-[15px] font-medium text-black/55">위동현</p>
                <h1 className="mt-3 break-keep text-[4rem] font-bold leading-[1.1] tracking-[-0.045em] text-black/95 m:text-[2.25rem]">
                    인프라와 보안까지 맡는
                    <br />
                    풀스택 개발자
                </h1>
                <p className="mt-6 max-w-[38rem] break-keep text-[1.25rem] leading-relaxed text-black/60 m:text-base">
                    <Marked text="화면과 API를 만들고, 서비스가 올라갈 **클라우드를 설계**하고, **보안 요구사항을 구조로** 풀어냅니다. AWS 서버리스부터 쿠버네티스, 폐쇄망까지 운영하며 **의료기기 사이버보안 시험성적서**를 직접 작성합니다." />
                </p>
                <div className="mt-8 flex gap-3 text-base font-medium">
                    <a href="#projects" className="flex h-12 items-center rounded-lg bg-[#0075de] px-5 text-white transition-colors hover:bg-[#005bab]">
                        프로젝트 보기
                    </a>
                    <a
                        href="https://github.com/weaall"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 items-center rounded-lg bg-[#e6f3fe] px-5 text-[#005bab] transition-colors hover:bg-[#d4e6fa]"
                    >
                        GitHub
                    </a>
                </div>
            </section>

            {/* 하는 일 */}
            <section className="pt-36 m:pt-20">
                <SectionHead n="01" label="하는 일" title="이런 일을 합니다" />
                <div className="mt-10 grid grid-cols-2 m:mt-8 m:grid-cols-1 [&>*:nth-child(even)]:border-l [&>*:nth-child(even)]:pl-8 m:[&>*:nth-child(even)]:border-l-0 m:[&>*:nth-child(even)]:pl-0">
                    {ROLES.map((r) => (
                        <div key={r.t} className="border-t border-[#ecebe9] py-7 pr-8 m:py-6 m:pr-0">
                            <h3 className="text-[22px] font-bold tracking-[-0.02em] text-black/95">{r.t}</h3>
                            <p className="mt-2 break-keep text-[16px] leading-relaxed text-black/60">
                                <Marked text={r.d} />
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 프로젝트 */}
            <section id="projects" className="scroll-mt-24 pt-36 m:pt-20">
                <SectionHead n="02" label="이력" title="걸어온 길" />
                <ol className="mt-10 border-b border-[#ecebe9] m:mt-8">
                    {HISTORY.map((h) => (
                        <li key={h.period} className="grid grid-cols-[11rem_1fr] gap-8 border-t border-[#ecebe9] py-8 m:grid-cols-1 m:gap-2 m:py-6">
                            <span className="pt-0.5 text-[14px] font-medium tabular-nums text-black/45">{h.period}</span>
                            <div>
                                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-black/90 m:text-[19px]">{h.org}</h3>
                                {h.role && <p className="mt-0.5 text-[15px] text-black/55">{h.role}</p>}
                                {h.note && (
                                    <ul className="mt-3 flex flex-col gap-1">
                                        {h.note.map((n) => (
                                            <li key={n} className="flex gap-2 text-[15px] text-black/65">
                                                <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-black/35" />
                                                <span>
                                                    <Marked text={n} />
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {h.projects && (
                                    <ul className="mt-4 border-t border-[#ecebe9]">
                                        {h.projects.map((p) => (
                                            <ProjectRow key={p.name} p={p} />
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            {/* 기술 */}
            <section className="pt-36 m:pt-20">
                <SectionHead n="03" label="기술" title="SKILLS" />
                <div className="mt-10 m:mt-8">
                    {STACK.map((g) => (
                        <div key={g.t} className="grid grid-cols-[11rem_1fr] gap-8 border-t border-[#ecebe9] py-7 m:grid-cols-1 m:gap-3 m:py-6">
                            <h3 className="text-[18px] font-bold text-black/90">{g.t}</h3>
                            <div className="flex flex-col divide-y divide-dashed divide-[#e3e2e0]">
                                {(g.rows ?? [{ label: "", items: g.items ?? [] }]).map((r) => (
                                    <div key={r.label || g.t} className="py-4 first:pt-0 last:pb-0">
                                        {r.label && (
                                            <p className="mb-2 flex items-center gap-1.5 text-[13px] font-semibold text-black/50">
                                                {r.logo && <Logo src={r.logo} size={14} />}
                                                {r.label}
                                            </p>
                                        )}
                                        <ul className="flex flex-wrap gap-2">
                                            {r.items.map((it) => (
                                                <li
                                                    key={it.n}
                                                    className="flex items-center gap-1.5 rounded-lg bg-[#f9f9f8] px-2.5 py-1.5 text-[14px] text-black/75 shadow-[0_0_0_1px_#ecebe9]"
                                                >
                                                    {it.logo && <Logo src={it.logo} size={16} />}
                                                    {it.n}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 글 */}
            <section className="pt-36 m:pt-20">
                <SectionHead n="04" label="글" title="글로 남긴 기록" />
                <div className="mt-10 grid grid-cols-2 gap-x-8 m:mt-8 m:grid-cols-1">
                    {POSTS.map((p) => (
                        <a
                            key={p.href}
                            href={p.href}
                            className="group flex items-center justify-between gap-4 border-t border-[#ecebe9] py-5 transition-colors hover:bg-[#f9f9f8]"
                        >
                            <span className="break-keep text-[16px] font-semibold text-black/85">{p.t}</span>
                            <span className="text-black/40 transition-transform group-hover:translate-x-1">→</span>
                        </a>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="flex flex-col items-center py-44 text-center m:py-24">
                <h2 className={H2}>함께 이야기해요.</h2>
                <div className="mt-6 flex gap-3 text-base font-medium">
                    <a
                        href="https://github.com/weaall"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 items-center rounded-lg bg-[#0075de] px-5 text-white transition-colors hover:bg-[#005bab]"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://www.instagram.com/wea_all/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 items-center rounded-lg bg-[#e6f3fe] px-5 text-[#005bab] transition-colors hover:bg-[#d4e6fa]"
                    >
                        인스타그램
                    </a>
                </div>
            </section>
        </div>
    );
}
