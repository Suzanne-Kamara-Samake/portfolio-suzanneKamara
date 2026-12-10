import Carousel from "../../components/Carousel";
import LanguageToggle from "../../components/layout/LanguageToggle";
import MotionReveal from "../../components/MotionReveal";
import PageTitle from "../../components/ui/PageTitle";

export default function Projects() {
    return (
        <main className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden max-md:items-start max-md:pt-2">
            <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(214.2deg, #FAF9EB 59.16%, #ACE5EA 98.72%)",
                }}
            />
            <div className="relative mx-auto aspect-[1440/1017] w-[min(100vw,141.59dvh,1440px)] max-md:aspect-auto max-md:h-[calc(100dvh-112px)] max-md:min-h-0 max-md:w-full max-md:flex max-md:flex-col max-md:items-center max-md:gap-[2dvh] max-md:px-4">
                <div className="absolute left-[2.78%] top-[1.97%] z-20 max-md:relative max-md:left-auto max-md:top-auto max-md:self-start">
                    <LanguageToggle
                        appearance="projects"
                        className="max-md:h-12 max-md:w-[84px] max-md:text-sm"
                    />
                </div>
                <MotionReveal
                    className="absolute left-[17.1%] top-[4.5%] z-10 w-max max-md:relative max-md:left-auto max-md:top-auto max-md:self-start"
                    delay={0.05}
                >
                    <PageTitle
                        accent1="My"
                        className="whitespace-nowrap max-md:whitespace-normal max-md:text-[clamp(1rem,6vw,2rem)] max-md:leading-none max-md:tracking-[-0.06em]"
                        title="Projects"
                    />
                </MotionReveal>
                <div className="absolute left-[14%] top-[20%] w-[84%] max-w-[1200px] max-md:relative max-md:left-auto max-md:top-auto max-md:w-full">
                    <Carousel />
                </div>
            </div>
        </main>
    );
}
