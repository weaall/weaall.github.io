/**
 * 로고를 "실제로 보이는 크기" 기준으로 맞춰 그린다.
 * 파일마다 여백 · 가로세로 비율 · 칠한 면적이 달라서 같은 h-4 로 두면 크기가 들쭉날쭉해 보인다.
 * BOX 의 값은 각 파일에서 투명 · 흰 여백을 뺀 보이는 영역이다(브라우저 캔버스로 잰 값).
 *   [x, y, w, h] 보이는 영역 위치 · 크기(이미지 대비 비율), a: 보이는 영역의 가로/세로, d: 그 안을 칠한 비율
 * 새 로고를 쓰면 여기에 값을 더한다. 없는 파일은 여백 없는 정사각형으로 본다.
 */

type Box = [x: number, y: number, w: number, h: number, a: number, d: number];

const S = "/assets/stack/";
const NCP = "/assets/portfolio/mnai/ncp/";
const AWS_TILE: Box = [0, 0, 1, 1, 1, 0.89];

const BOX: Record<string, Box> = {
    // 프로젝트 로고
    "/assets/weaall-ui.png": [0, 0, 1, 1, 1, 0.21],
    "/assets/portfolio/medsec/mnai-mark.png": [0.005, 0.053, 0.993, 0.878, 1.144, 0.56],
    "/assets/portfolio/minds-navi/minds-navi-logo.png": [0.147, 0.12, 0.708, 0.75, 0.943, 0.43],
    "/assets/portfolio/prove-lite/prove_l_logo.png": [0, 0, 1, 1, 4.651, 0.41],
    "/assets/portfolio/medsec/cheeu-logo.png": [0.01, 0.035, 0.983, 0.867, 4.01, 0.21],
    "/assets/portfolio/medsec/varabom-logo.png": [0.005, 0, 0.995, 0.763, 5.606, 0.44],
    "/assets/qugo-logo.png": [0, 0, 1, 1, 2.823, 0.3],
    "/assets/footer/travelo.png": [0.25, 0.125, 0.497, 0.75, 0.663, 0.37],
    // 클라우드
    "/assets/mono/aws_mono.svg": [0, 0.263, 1, 0.6, 1.667, 0.33],
    [S + "aws-AWSLambda.svg"]: AWS_TILE,
    [S + "aws-AWSAmplify.svg"]: AWS_TILE,
    [S + "aws-AWSAppSync.svg"]: AWS_TILE,
    [S + "aws-AmazonCognito.svg"]: AWS_TILE,
    [S + "aws-AmazonDynamoDB.svg"]: AWS_TILE,
    [S + "aws-AmazonRDS.svg"]: AWS_TILE,
    [S + "aws-AmazonElastiCache.svg"]: AWS_TILE,
    [S + "aws-AmazonSimpleStorageService.svg"]: AWS_TILE,
    [S + "aws-AmazonCloudFront.svg"]: AWS_TILE,
    [S + "aws-AmazonRoute53.svg"]: AWS_TILE,
    [S + "aws-AmazonEC2.svg"]: AWS_TILE,
    [S + "aws-AmazonElasticContainerService.svg"]: AWS_TILE,
    [S + "aws-AmazonElasticContainerRegistry.svg"]: AWS_TILE,
    [S + "aws-AmazonSimpleEmailService.svg"]: AWS_TILE,
    [S + "aws-AWSCloudFormation.svg"]: AWS_TILE,
    [S + "googlecloud.svg"]: [0, 0.098, 1, 0.805, 1.242, 0.55],
    [S + "gcp-computeengine.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-cloudsql.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-cloudstorage.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-networking.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-containers.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-securityidentity.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-observability.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-databases.svg"]: [0.102, 0.102, 0.795, 0.795, 1, 0.43],
    [S + "gcp-cloudrun.svg"]: [0.105, 0.105, 0.79, 0.79, 1, 0.29],
    [S + "pm2.svg"]: [0, 0.09, 1, 0.82, 1.22, 0.47],
    [S + "naver.svg"]: [0, 0, 1, 1, 1, 0.8],
    [NCP + "kubernetes-service.png"]: [0, 0, 1, 1, 1, 0.44],
    [NCP + "container-registry.png"]: [0, 0.077, 1, 0.807, 1.238, 0.47],
    [NCP + "load-balancer.png"]: [0.04, 0.04, 0.92, 0.92, 1, 0.48],
    [NCP + "cloud-db.png"]: [0.04, 0.035, 0.92, 0.932, 0.987, 0.37],
    [NCP + "object-storage.png"]: [0.04, 0.04, 0.92, 0.92, 1, 0.47],
    [NCP + "kms.png"]: [0.083, 0.048, 0.917, 0.953, 0.963, 0.5],
    [NCP + "anti-ddos.png"]: [0.022, 0.04, 0.955, 0.945, 1.011, 0.41],
    [NCP + "acg.png"]: [0.04, 0.04, 0.92, 0.92, 1, 0.43],
    // 컨테이너 · 배포 · 보안
    [S + "kubernetes.svg"]: [0, 0.015, 1, 0.97, 1.031, 0.57],
    [S + "docker.svg"]: [0, 0.14, 1, 0.72, 1.389, 0.53],
    [S + "nginx.svg"]: [0.065, 0, 0.87, 1, 0.87, 0.59],
    [S + "caddy.svg"]: [0, 0.018, 1, 0.963, 1.039, 0.27],
    [S + "ubuntu.svg"]: [0, 0.018, 1, 0.965, 1.036, 0.36],
    [S + "apachekafka.svg"]: [0.195, 0, 0.61, 1, 0.61, 0.42],
    [S + "argo.svg"]: [0.107, 0, 0.785, 1, 0.785, 0.37],
    [S + "githubactions.svg"]: [0, 0, 1, 1, 1, 0.26],
    [S + "gitlab.svg"]: [0, 0.018, 1, 0.965, 1.036, 0.59],
    [S + "prometheus.svg"]: [0, 0, 1, 1, 1, 0.54],
    [S + "grafana.svg"]: [0.04, 0, 0.92, 1, 0.92, 0.42],
    [S + "falco.svg"]: [0.092, 0, 0.813, 1, 0.813, 0.25],
    [S + "gnuprivacyguard.svg"]: [0.122, 0, 0.755, 1, 0.755, 0.44],
    // 백엔드
    [S + "nodedotjs.svg"]: [0.055, 0, 0.89, 1, 0.89, 0.34],
    [S + "nestjs.svg"]: [0, 0, 1, 1, 1, 0.51],
    [S + "express.svg"]: [0, 0.133, 1, 0.735, 1.361, 0.26],
    [S + "prisma.svg"]: [0.085, 0, 0.83, 1, 0.83, 0.34],
    [S + "graphql.svg"]: [0.055, 0, 0.89, 1, 0.89, 0.32],
    [S + "socketdotio.svg"]: [0, 0, 1, 1, 1, 0.26],
    [S + "puppeteer.svg"]: [0.163, 0, 0.675, 1, 0.675, 0.26],
    [S + "mysql.svg"]: [0, 0.16, 1, 0.68, 1.471, 0.17],
    [S + "postgresql.svg"]: [0.018, 0, 0.965, 1, 0.965, 0.21],
    [S + "redis.svg"]: [0, 0.037, 1, 0.925, 1.081, 0.59],
    [S + "mongodb.svg"]: [0.275, 0, 0.45, 1, 0.45, 0.6],
    [S + "python.svg"]: [0.005, 0, 0.99, 1, 0.99, 0.63],
    // 프론트엔드
    [S + "react.svg"]: [0, 0.055, 1, 0.89, 1.124, 0.34],
    [S + "nextdotjs.svg"]: [0, 0, 1, 1, 1, 0.7],
    [S + "typescript.svg"]: [0, 0, 1, 1, 1, 0.82],
    [S + "vite.svg"]: [0, 0.022, 1, 0.955, 1.047, 0.49],
    [S + "tailwindcss.svg"]: [0, 0.2, 1, 0.6, 1.667, 0.35],
    [S + "recoil.svg"]: [0.285, 0, 0.43, 1, 0.43, 0.36],
    [S + "swr.svg"]: [0, 0.38, 1, 0.24, 4.167, 0.39],
    [S + "chartdotjs.svg"]: [0.065, 0, 0.87, 1, 0.87, 0.49],
    [S + "storybook.svg"]: [0.098, 0, 0.805, 1, 0.805, 0.7],
    [S + "jest.svg"]: [0.045, 0, 0.91, 1, 0.91, 0.34],
};

/**
 * size: 정사각형 로고가 차지할 한 변(px). 넓은 로고는 같은 면적이 되도록 납작하게, 좁은 로고는 길쭉하게 그린다.
 * maxW: 가로로 아주 긴 워드마크가 넘치지 않게 막는 최대 너비(기본 size 의 2배).
 */
export function Logo({ src, size, maxW = size * 2, alt = "" }: { src: string; size: number; maxW?: number; alt?: string }) {
    const [x, y, bw, bh, a, d] = BOX[src] ?? [0, 0, 1, 1, 1, 0.5];
    // 빽빽하게 칠한 타일은 커 보이고 가는 선 로고는 작아 보여서 살짝 보정한다
    const k = Math.min(1.1, Math.max(0.85, Math.pow(0.5 / d, 0.25)));
    let w = size * Math.sqrt(a) * k;
    let h = (size / Math.sqrt(a)) * k;
    if (w > maxW) {
        h *= maxW / w;
        w = maxW;
    }
    const fullW = w / bw;
    const fullH = h / bh;
    return (
        <span className="relative inline-block shrink-0 overflow-hidden" style={{ width: w, height: h }}>
            <img className="absolute max-w-none" style={{ width: fullW, height: fullH, left: -x * fullW, top: -y * fullH }} src={src} alt={alt} />
        </span>
    );
}
