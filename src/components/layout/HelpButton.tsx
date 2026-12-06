"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage, type Language } from "../LanguageProvider";

type HelpPage = "home" | "about" | "projects" | "contact";

const helpCopy: Record<Language, Record<HelpPage, {
    title: string;
    introduction: string;
    tips: string[];
}>> = {
    fr: {
        home: {
            title: "Comment naviguer ?",
            introduction: "Quelques repères pour découvrir le portfolio :",
            tips: [
                "Le sélecteur FR / EN en haut à gauche change la langue.",
                "« En savoir plus » et le personnage ouvrent la page À propos.",
                "L’ordinateur ouvre la page Projets.",
            ],
        },
        about: {
            title: "À propos",
            introduction: "Pour parcourir le portfolio :",
            tips: [
                "Le sélecteur FR / EN change la langue.",
                "Les icônes de navigation ouvrent À propos, Projets et Contact.",
                "Un geste vertical ou la molette permet de passer d’une page à l’autre.",
            ],
        },
        projects: {
            title: "Découvrir les projets",
            introduction: "Le carousel présente chaque projet en plusieurs étapes :",
            tips: [
                "Les flèches latérales permettent de changer de projet.",
                "La flèche centrale affiche les stacks, puis la description.",
                "Faites défiler la description pour lire la suite.",
                "Les icônes de navigation permettent de changer de page.",
            ],
        },
        contact: {
            title: "Me contacter",
            introduction: "Pour me joindre :",
            tips: [
                "L’adresse e-mail et le numéro de téléphone sont cliquables.",
                "Le formulaire est actuellement indisponible.",
                "Les icônes de navigation permettent de revenir aux autres pages.",
            ],
        },
    },
    en: {
        home: {
            title: "How to navigate",
            introduction: "A few tips to explore the portfolio:",
            tips: [
                "Use FR / EN in the top-left corner to change the language.",
                "Learn More and the character open the About page.",
                "The computer opens the Projects page.",
            ],
        },
        about: {
            title: "About me",
            introduction: "To explore the portfolio:",
            tips: [
                "Use FR / EN to change the language.",
                "The navigation icons open About, Projects, and Contact.",
                "Scroll or swipe vertically to move between pages.",
            ],
        },
        projects: {
            title: "Explore the projects",
            introduction: "The carousel presents each project in a few steps:",
            tips: [
                "Use the side arrows to change projects.",
                "The center arrow shows the tech stack, then the description.",
                "Scroll inside the description to read the rest.",
                "Use the navigation icons to change pages.",
            ],
        },
        contact: {
            title: "Get in touch",
            introduction: "You can contact me directly:",
            tips: [
                "The email address and phone number are clickable.",
                "The contact form is currently unavailable.",
                "Use the navigation icons to return to the other pages.",
            ],
        },
    },
};

const themes: Record<HelpPage, {
    button: string;
    panel: string;
    accent: string;
}> = {
    home: {
        button: "border-rose text-white hover:bg-rose/20",
        panel: "border-rose/70 bg-[#071620]/95 text-white",
        accent: "text-rose",
    },
    about: {
        button: "border-white/80 text-white hover:bg-white/15",
        panel: "border-white/70 bg-neutral-dioxazine-purple/95 text-white",
        accent: "text-neutral-mimi-pink",
    },
    projects: {
        button: "border-neutral-dioxazine-purple/80 text-neutral-dioxazine-purple hover:bg-neutral-dioxazine-purple/10",
        panel: "border-neutral-dioxazine-purple/50 bg-old-lace/95 text-neutral-dioxazine-purple",
        accent: "text-rose",
    },
    contact: {
        button: "border-rose/80 text-rose hover:bg-neutral-mimi-pink/40",
        panel: "border-rose/60 bg-old-lace/95 text-neutral-dioxazine-purple",
        accent: "text-rose",
    },
};

function getHelpPage(pathname: string): HelpPage {
    if (pathname === "/about" || pathname.startsWith("/about/")) return "about";
    if (pathname === "/projects" || pathname.startsWith("/projects/")) return "projects";
    if (pathname === "/contact" || pathname.startsWith("/contact/")) return "contact";
    return "home";
}

export default function HelpButton() {
    const pathname = usePathname();
    return <HelpButtonContent key={pathname} pathname={pathname} />;
}

function HelpButtonContent({ pathname }: { pathname: string }) {
    const { lang } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const page = getHelpPage(pathname);
    const copy = helpCopy[lang][page];
    const theme = themes[page];
    const bottomAnchored = page === "about" || page === "contact";
    const positionClass = bottomAnchored
        ? "bottom-[clamp(16px,4.5vh,36px)] max-md:bottom-auto max-md:top-4"
        : "top-[clamp(16px,4.2vh,32px)]";
    const panelPositionClass = bottomAnchored
        ? "bottom-full mb-3"
        : "top-full mt-3";

    useEffect(() => {
        if (!isOpen) return;

        closeRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                setIsOpen(false);
                triggerRef.current?.focus();
            }
        };
        const handlePointerDown = (event: PointerEvent) => {
            if (
                event.target instanceof Node
                && !containerRef.current?.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown, true);
        document.addEventListener("pointerdown", handlePointerDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown, true);
            document.removeEventListener("pointerdown", handlePointerDown);
        };
    }, [isOpen]);

    return (
        <div
            className={`fixed right-[clamp(16px,2.4vw,36px)] z-[70] max-md:right-4 ${positionClass}`}
            ref={containerRef}
        >
            <button
                aria-controls="site-help-panel"
                aria-expanded={isOpen}
                aria-haspopup="dialog"
                aria-label={
                    isOpen
                        ? lang === "fr" ? "Fermer l’aide" : "Close help"
                        : lang === "fr" ? "Ouvrir l’aide" : "Open help"
                }
                className={`flex size-14 items-center justify-center rounded-full border bg-black/10 text-[32px] leading-none backdrop-blur-[6px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose max-md:size-12 max-md:text-[28px] ${theme.button}`}
                onClick={() => setIsOpen((open) => !open)}
                ref={triggerRef}
                type="button"
            >
                ?
            </button>
            <section
                aria-labelledby="site-help-title"
                aria-modal="false"
                className={`absolute right-0 ${panelPositionClass} w-[min(360px,calc(100vw-2rem))] max-h-[min(70dvh,520px)] overflow-y-auto overscroll-contain rounded-2xl border p-5 shadow-xl backdrop-blur-xl max-md:p-4 ${theme.panel}`}
                data-help-panel
                hidden={!isOpen}
                id="site-help-panel"
                role="dialog"
            >
                <div className="mb-3 flex items-start justify-between gap-4">
                    <h2
                        className={`font-krona-one text-base leading-snug ${theme.accent}`}
                        id="site-help-title"
                    >
                        {copy.title}
                    </h2>
                    <button
                        aria-label={lang === "fr" ? "Fermer l’aide" : "Close help"}
                        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-current/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose"
                        onClick={() => {
                            setIsOpen(false);
                            triggerRef.current?.focus();
                        }}
                        ref={closeRef}
                        type="button"
                    >
                        <svg
                            aria-hidden="true"
                            className="size-4"
                            fill="none"
                            viewBox="0 0 16 16"
                        >
                            <path
                                d="M3 3l10 10M13 3 3 13"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeWidth="1.5"
                            />
                        </svg>
                    </button>
                </div>
                <p className="mb-3 text-sm leading-relaxed">{copy.introduction}</p>
                <ul className="space-y-2 text-sm leading-relaxed">
                    {copy.tips.map((tip) => (
                        <li className="flex gap-2" key={tip}>
                            <span aria-hidden="true" className={`shrink-0 ${theme.accent}`}>
                                *
                            </span>
                            <span>{tip}</span>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
