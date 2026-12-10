"use client";

import Image from "next/image";
import localFont from "next/font/local";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage, type Language } from "./LanguageProvider";
import carouselBackground from "../assets/carousel.svg";
import evisuImage from "../assets/carousel/evisu.png";
import suflixImage from "../assets/carousel/suflix.png";
import dataVisuImage from "../assets/carousel/datavisu.png";
import wishlistMakerImage from "../assets/carousel/wishlist.png";

const anonymousProFont = localFont({
    src: "../assets/AnonymousPro-Regular.ttf",
});

const kronaOneFont = localFont({
    src: "../assets/KronaOne-Regular.ttf",
});

type ProjectSlide = {
    image: typeof evisuImage | typeof suflixImage | typeof dataVisuImage | typeof wishlistMakerImage;
    title: Record<Language, string>;
    heading: Record<Language, string>;
    description: Record<Language, string>;
    technologies: string;
    websiteUrl: string;
    githubUrl: string;
};

const labels: Record<Language, {
    previousProject: string;
    nextProject: string;
    showStacks: string;
    showDescription: string;
    returnToStacks: string;
    returnToCover: string;
}> = {
    fr: {
        previousProject: "Projet précédent",
        nextProject: "Projet suivant",
        showStacks: "Afficher les technologies du projet",
        showDescription: "Afficher la description détaillée",
        returnToStacks: "Revenir aux technologies du projet",
        returnToCover: "Revenir à la couverture",
    },
    en: {
        previousProject: "Previous project",
        nextProject: "Next project",
        showStacks: "Show project technologies",
        showDescription: "Show the detailed description",
        returnToStacks: "Return to project technologies",
        returnToCover: "Return to cover",
    },
};

const slides: ProjectSlide[] = [
    {
        image: evisuImage,
        title: {
            fr: "Evisu : site de click and collect",
            en: "Evisu: click-and-collect website",
        },
        heading: {
            fr: "EVISU : SITE DE CLICK AND COLLECT -->",
            en: "EVISU: CLICK-AND-COLLECT WEBSITE -->",
        },
        description: {
            fr: "Ce projet a été réalisé dans le cadre d'un BUT MMI (en 2ème) année. L'objectif était de réaliser un site de type click and collect en se basant sur une enseigne existante. J'ai personnellement décidé de choisir la marque japonaise evisu qui est une marque nottement pour la ventre d'arcticle en denim. Ce projet m'as initié à la gestion d'une API REST et la configuration d'un Router web. Concernant les stacks, le projet été réalisé en HTML et JavaScript avec Tailwind pour le front (dossier /client) et PHP pour le back (dossier /api). Ce projet a été réalisé sur deux semaines. La première semaine a surtout concernée le maquettage de l'application en mettant l'accent sur la fluidité du parcours utilisateur et la responsivité",
            en: "This project was completed during the second year of my BUT MMI degree. The goal was to build a click-and-collect website based on an existing brand. I chose the Japanese brand Evisu, known for its denim clothing. The project introduced me to working with a REST API and configuring a web router. The front end (the /client folder) uses HTML, JavaScript, and Tailwind; the back end (the /api folder) uses PHP. The project took two weeks. The first week focused on designing the application, with particular attention to a smooth user journey and responsive layout.",
        },
        technologies: "HTML5 • TAILWIND • REACT • MYSQL",
        websiteUrl: "https://clickandcollectevisu.vercel.app/",
        githubUrl: "https://github.com/Suzanne-Kamara-Samake/clickandcollectevisu",
    },
    {
        image: suflixImage,
        title: {
            fr: "Suflix : site de streaming",
            en: "Suflix: streaming website",
        },
        heading: {
            fr: "SUFLIX : SITE DE STREAMING -->",
            en: "SUFLIX: STREAMING WEBSITE -->",
        },
        description: {
            fr: "Ce projet a été réalisé dans le cadre universitaire. L’objectif était de prendre ....",
            en: "This project was completed as part of a university course. The objective was to take ...",
        },
        technologies: "HTML5 • JAVASCRIPT • MYSQL",
        websiteUrl: "https://suzannekamara.alwaysdata.net/suflix/app/index.html",
        githubUrl: "https://github.com/Suzanne-Kamara-Samake/SAE2.03",
    },
    {
        image: dataVisuImage,
        title: {
            fr: "DataVisu : site de visualisation de données",
            en: "DataVisu: data visualization website",
        },
        heading: {
            fr: "DATAVISU : SITE DE VISUALISATION DE DONNÉES -->",
            en: "DATAVISU: DATA VISUALIZATION WEBSITE -->",
        },
        description: {
            fr: "Ce projet a été réalisé dans le cadre universitaire. L’objectif était de prendre ....",
            en: "This project was completed as part of a university course. The objective was to take ...",
        },
        technologies: "HTML5 • JAVASCRIPT • CSS",
        websiteUrl: "https://datavisu.vercel.app/",
        githubUrl: "https://github.com/Suzanne-Kamara-Samake/SAE3.03",
    },
    {
        image: wishlistMakerImage,
        title: {
            fr: "Wishlist Maker : site de création de listes de souhaits",
            en: "Wishlist Maker: wish list creation website",
        },
        heading: {
            fr: "WISHLIST MAKER : SITE DE CRÉATION DE LISTES DE SOUHAITS -->",
            en: "WISHLIST MAKER: WISH LIST CREATION WEBSITE -->",
        },
        description: {
            fr: "Ce projet a été réalisé dans le cadre universitaire. L’objectif était de prendre ....",
            en: "This project was completed as part of a university course. The objective was to take ...",
        },
        technologies: "SYMFONY • DOCKER • MYSQL",
        websiteUrl: "https://suzannekamara.alwaysdata.net/wishlist-maker/",
        githubUrl: "https://github.com/SuzanneKamara/R5.06",
        
    },
] as const;

export default function Carousel() {
    const { lang } = useLanguage();
    const shouldAnimate = useReducedMotion() === false;
    const [activeSlide, setActiveSlide] = useState(0);
    const [slideDirection, setSlideDirection] = useState<-1 | 1>(1);
    const [activeView, setActiveView] = useState<"cover" | "stacks" | "description">("cover");
    const [hasMoreDescription, setHasMoreDescription] = useState(false);
    const descriptionRef = useRef<HTMLParagraphElement>(null);
    const slide = slides[activeSlide];
    const slideTitle = slide.title[lang];
    const slideHeading = slide.heading[lang];
    const slideDescription = slide.description[lang];

    const moveToSlide = useCallback((direction: -1 | 1) => {
        setSlideDirection(direction);
        setActiveSlide((current) => (current + direction + slides.length) % slides.length);
        setActiveView("cover");
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (
                event.target instanceof HTMLElement
                && event.target.closest("[data-description-scroller]")
                && (event.key === "ArrowLeft" || event.key === "ArrowRight")
            ) {
                return;
            }
            if (event.key === "Escape") {
                setActiveView("cover");
            }
            if (event.key === "ArrowLeft") {
                moveToSlide(-1);
            }
            if (event.key === "ArrowRight") {
                moveToSlide(1);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [moveToSlide]);

    useEffect(() => {
        const description = descriptionRef.current;
        if (activeView !== "description" || !description) {
            setHasMoreDescription(false);
            return;
        }

        const updateScrollHint = () => {
            setHasMoreDescription(
                description.scrollTop + description.clientHeight < description.scrollHeight - 1,
            );
        };
        const resizeObserver = new ResizeObserver(updateScrollHint);

        resizeObserver.observe(description);
        updateScrollHint();

        return () => resizeObserver.disconnect();
    }, [activeSlide, activeView]);

    return (
        <div className="relative aspect-[1000/565.868] w-full max-w-[1200px]">
            <button
                aria-label={labels[lang].previousProject}
                className="absolute left-px top-[43.12%] z-30 flex h-[13.96%] w-[7.9%] items-center justify-center transition-transform hover:scale-110 max-md:size-12"
                onClick={() => moveToSlide(-1)}
                type="button"
            >
                <Image
                    alt=""
                    aria-hidden="true"
                    className="h-[75%] w-[86.6%] rotate-[-90deg]"
                    height={59}
                    src="/carousel-right.svg"
                    width={68}
                />
            </button>
            <motion.div
                animate={{ opacity: 1, x: 0, scale: 1 }}
                className="absolute left-1/2 top-0 aspect-[844/567] w-[84.4%] -translate-x-1/2"
                initial={{ opacity: 0, x: slideDirection * 32, scale: 0.98 }}
                key={activeSlide}
                transition={{
                    duration: shouldAnimate ? 0.4 : 0,
                    ease: "easeOut",
                }}
            >
                <div className="absolute left-[3.67%] top-[7.23%] h-[87.48%] w-[92.65%] overflow-hidden">
                    <Image
                        alt={slideTitle}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1000px) 78.2vw, 782px"
                        src={slide.image}
                    />
                </div>
                <Image
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none z-10"
                    fill
                    sizes="(max-width: 1000px) 84.4vw, 844px"
                    src={carouselBackground}
                />
                <div className={`absolute left-[15.28%] top-[13.05%] z-20 flex h-[6.35%] w-[68.6%] items-center rounded-full bg-black/20 pl-[4.66%] text-[clamp(10px,1.4vw,14px)] text-neutral-mimi-pink ${kronaOneFont.className}`}>
                    {slideTitle}
                </div>
                <button
                    aria-controls={activeView === "cover" ? undefined : "active-project-view"}
                    aria-expanded={activeView !== "cover"}
                    aria-label={
                        activeView === "cover"
                            ? labels[lang].showStacks
                            : activeView === "stacks"
                                ? labels[lang].showDescription
                                : labels[lang].returnToStacks
                    }
                    className={`absolute left-1/2 z-30 size-[clamp(42px,4.375vw,63px)] -translate-x-1/2 transition-transform hover:scale-110 ${
                        activeView === "description"
                            ? "top-[25.04%]"
                            : "top-[80.6%] rotate-180 max-md:top-[82%]"
                    }`}
                    onClick={() => setActiveView((current) => {
                        if (current === "cover") return "stacks";
                        return current === "stacks" ? "description" : "stacks";
                    })}
                    type="button"
                >
                    <Image
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="63px"
                        src="/carousel-up.svg"
                    />
                </button>
                {activeView !== "cover" && (
                    <>
                        <div
                            aria-live="polite"
                            className={`absolute z-20 overflow-hidden rounded-[10px] bg-[rgba(249,220,220,0.75)] text-neutral-dioxazine-purple backdrop-blur-[3.5px] ${
                                activeView === "description"
                                    ? "left-[8.89%] top-[41.98%] h-[44.27%] w-[82.23%]"
                                    : "left-[15%] top-[23%] h-[52%] w-[70%] max-md:left-[6%] max-md:top-[20%] max-md:h-[60%] max-md:w-[88%]"
                            }`}
                            id="active-project-view"
                        >
                            {activeView === "stacks" ? (
                                <div className="absolute left-[5%] top-[8%] flex h-[84%] w-max max-w-[90%] flex-col justify-between p-2 max-md:left-[4%] max-md:top-[1%] max-md:h-[98%] max-md:p-1">
                                    <div className="grid min-h-[25px] grid-cols-[22px_minmax(0,1fr)] items-start max-md:grid-cols-[20px_minmax(0,1fr)]">
                                        <span className={`${kronaOneFont.className} text-[32px] leading-[15px] text-rose max-md:text-[22px] max-md:leading-[14px]`}>
                                            *
                                        </span>
                                        <h2 className={`${kronaOneFont.className} min-w-0 break-words text-[clamp(10px,2vw,20px)] leading-tight text-rose`}>
                                            {slide.technologies}
                                        </h2>
                                    </div>
                                    <a
                                        className={`${kronaOneFont.className} grid min-h-[29px] grid-cols-[clamp(20px,2.7vw,37px)_minmax(0,1fr)] items-start gap-[clamp(6px,0.95vw,13px)] text-[clamp(8px,1.2vw,12px)] leading-normal text-neutral-dioxazine-purple`}
                                        href={slide.websiteUrl}
                                        rel="noreferrer"
                                        target="_blank"
                                    >
                                        <Image
                                            alt=""
                                            aria-hidden="true"
                                            className="h-[clamp(20px,2.7vw,37px)] w-[clamp(20px,2.7vw,37px)]"
                                            height={37}
                                            src="/evisu/website.svg"
                                            width={37}
                                        />
                                        <span className="min-w-0 break-all leading-snug">{slide.websiteUrl}</span>
                                    </a>
                                    <a
                                        className={`${kronaOneFont.className} grid min-h-[29px] grid-cols-[clamp(20px,2.7vw,37px)_minmax(0,1fr)] items-start gap-[clamp(6px,0.95vw,13px)] text-[clamp(8px,1.2vw,12px)] leading-normal text-neutral-dioxazine-purple`}
                                        href={slide.githubUrl}
                                        rel="noreferrer"
                                        target="_blank"
                                    >
                                        <Image
                                            alt=""
                                            aria-hidden="true"
                                            className="h-[clamp(20px,2.7vw,37px)] w-[clamp(20px,2.7vw,37px)]"
                                            height={36}
                                            src="/evisu/github-fill.svg"
                                            width={37}
                                        />
                                        <span className="min-w-0 break-all leading-snug">{slide.githubUrl}</span>
                                    </a>
                                </div>
                            ) : (
                                <>
                                    <h2 className={`absolute left-[3.31%] top-[9.16%] h-[9.96%] w-[93.08%] truncate text-[clamp(10px,1.39vw,20px)] leading-normal text-rose ${kronaOneFont.className}`}>
                                        {slideHeading}
                                    </h2>
                                    <div className="absolute left-[3.31%] top-[25.9%] h-[63.35%] w-[93.08%]">
                                        <p
                                            aria-label={`${lang === "fr" ? "Description de" : "Description of"} ${slideTitle}`}
                                            className={`h-full overflow-y-auto text-[clamp(12px,1.67vw,24px)] leading-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose ${anonymousProFont.className}`}
                                            data-description-scroller
                                            onScroll={(event) => {
                                                const description = event.currentTarget;
                                                setHasMoreDescription(
                                                    description.scrollTop + description.clientHeight < description.scrollHeight - 1,
                                                );
                                            }}
                                            ref={descriptionRef}
                                            role="region"
                                            tabIndex={0}
                                        >
                                            {slideDescription}
                                        </p>
                                        {hasMoreDescription && (
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-[rgba(249,220,220,0.75)] to-transparent"
                                            />
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                        <button
                            aria-label={labels[lang].returnToCover}
                            className="absolute left-[92.3%] top-[2.47%] z-30 h-[6.35%] w-[4.27%] focus-visible:outline-2 focus-visible:outline-rose focus-visible:outline-offset-2"
                            onClick={() => setActiveView("cover")}
                            type="button"
                        />
                    </>
                )}
            </motion.div>
            <button
                aria-label={labels[lang].nextProject}
                className="absolute right-px top-[43.12%] z-30 flex h-[13.96%] w-[7.9%] items-center justify-center transition-transform hover:scale-110 max-md:size-12"
                onClick={() => moveToSlide(1)}
                type="button"
            >
                <Image
                    alt=""
                    aria-hidden="true"
                    className="h-[75%] w-[86.6%] rotate-90"
                    height={59}
                    src="/carousel-right.svg"
                    width={68}
                />
            </button>
        </div>
    );
}
