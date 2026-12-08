import MainBanner from "@/components/banner/MainBanner";
import HomeSections from "@/components/home/HomeSections";

export default function Home() {
    return (
        <div className="mx-auto max-w-[1252px] px-6 pt-36 m:px-4 m:pt-28">
            <MainBanner />
            <HomeSections />
        </div>
    );
}
