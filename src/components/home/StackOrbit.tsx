/**
 * 홈 '연결' 블록 — 가운데 손그림 얼굴을 다루는 인프라 도구 아이콘이 한 고리로 둘러싼다(움직이지 않음).
 * 크기는 436 × 327 판 기준: 고리 반지름 145, 아이콘 30, 가운데 원 104. 판 폭이 줄면 % 로 같이 줄어든다.
 * 클라우드 3곳 · 컨테이너 · GitOps · DB · 관측 도구 11개만 둔다.
 */

const S = "/assets/stack/";

const ICONS = [
    "aws.svg",
    "ncp.png",
    "googlecloud.svg",
    "docker.svg",
    "kubernetes.svg",
    "argo.svg",
    "mysql.svg",
    "postgresql.svg",
    "redis.svg",
    "grafana.svg",
    "prometheus.svg",
].map((f) => S + f);

/** 판 크기 · 고리 반지름 · 아이콘 크기(px, 판 기준) */
const W = 436;
const H = 327;
const R = 145;
const ICON = 30;

/** 가운데 얼굴 — 안경 쓴 개발자를 선 몇 개로 그린다 */
export function Face({ className = "h-[78%] w-[78%]" }: { className?: string }) {
    return (
        <svg viewBox="0 0 100 100" className={className} fill="none" stroke="#191918" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M22 44c2-17 15-27 30-27 14 0 25 9 27 24" />
            <path d="M30 30c6 4 15 5 22 1 6 5 15 6 22 2" />
            <circle cx="38" cy="54" r="9" />
            <circle cx="64" cy="54" r="9" />
            <path d="M47 54h8" />
            <path d="M42 72c5 5 13 5 18 0" />
        </svg>
    );
}

export function StackOrbit() {
    return (
        <section className="mt-28 flex w-full items-center justify-center gap-12 text-left m:mt-16 m:flex-col m:gap-6">
            <div className="relative w-full max-w-[436px] shrink-0" style={{ aspectRatio: `${W} / ${H}` }}>
                <span
                    className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#191918] bg-white"
                    style={{ width: `${((104 / W) * 100).toFixed(2)}%`, aspectRatio: "1" }}
                >
                    <Face />
                </span>
                {ICONS.map((src, i) => {
                    // 서버와 브라우저가 부동소수를 다르게 적어 수화가 어긋나므로 소수 두 자리로 고정한다
                    const a = (i / ICONS.length) * Math.PI * 2 - Math.PI / 2;
                    return (
                        <img
                            key={src}
                            src={src}
                            alt=""
                            className="absolute -translate-x-1/2 -translate-y-1/2 object-contain"
                            style={{
                                width: `${((ICON / W) * 100).toFixed(2)}%`,
                                aspectRatio: "1",
                                left: `${(50 + ((Math.cos(a) * R) / W) * 100).toFixed(2)}%`,
                                top: `${(50 + ((Math.sin(a) * R) / H) * 100).toFixed(2)}%`,
                            }}
                        />
                    );
                })}
            </div>
            <div className="max-w-[540px] m:text-center">
                <p className="text-[16px] leading-[24px] text-black/90">인프라 · 클라우드</p>
                <h2 className="break-keep text-[42px] font-bold leading-[48px] tracking-[-0.04em] text-black/95 m:text-[1.75rem] m:leading-[1.25]">다양한 인프라 설계, 운영 경험</h2>
                <p className="mt-3 break-keep text-[16px] leading-[24px] text-black/90">
                    AWS · 네이버 · 구글 클라우드에서 실서비스 인프라를 설계하고 운영했습니다. 쿠버네티스와 GitOps 배포, DB, 모니터링을 직접 구성하고, 그 구성을 사이버보안 문서와 인허가까지 이어 왔습니다.
                </p>
                <a href="#stack" className="mt-3 inline-flex items-center gap-1 text-[16px] leading-[24px] text-[#0075de] hover:underline">
                    기술 스택 모두 보기 <span aria-hidden>→</span>
                </a>
            </div>
        </section>
    );
}
