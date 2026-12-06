"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "../LanguageProvider";

interface NavBarProps {
    className?: string;
}

const items = [
    { href: "/about", fr: "À propos", en: "About me", icon: "user" },
    { href: "/projects", fr: "Projets", en: "Projects", icon: "projects" },
    { href: "/contact", fr: "Contact", en: "Contact", icon: "contact" },
] as const;

const iconSources = {
    user: "/nav/icon-user.svg",
    projects: "/nav/icon-projects.svg",
    contact: "/nav/icon-contact.svg",
} as const;

const routeThemes = {
    about: {
        container: "border-white/80 bg-white/20",
        foreground: "text-neutral-white",
        active: "bg-white/20 ring-2 ring-white/70",
        hover: "hover:bg-white/15",
        iconFilter: "brightness(0) invert(1)",
        tooltip: "bg-neutral-dioxazine-purple/90 text-neutral-white",
    },
    projects: {
        container: "border-neutral-dioxazine-purple/60 bg-old-lace/35",
        foreground: "text-neutral-dioxazine-purple",
        active: "bg-neutral-dioxazine-purple/10 ring-2 ring-neutral-dioxazine-purple/50",
        hover: "hover:bg-neutral-dioxazine-purple/10",
        iconFilter:
            "brightness(0) saturate(100%) invert(25%) sepia(15%) saturate(1000%) hue-rotate(239deg) brightness(91%) contrast(89%)",
        tooltip: "bg-neutral-dioxazine-purple/90 text-neutral-white",
    },
    contact: {
        container: "border-rose/80 bg-neutral-mimi-pink/45",
        foreground: "text-rose",
        active: "bg-neutral-mimi-pink/35 ring-2 ring-rose/70",
        hover: "hover:bg-neutral-mimi-pink/50",
        iconFilter:
            "brightness(0) saturate(100%) invert(34%) sepia(91%) saturate(4852%) hue-rotate(326deg) brightness(101%) contrast(103%)",
        tooltip: "bg-rose/90 text-neutral-white",
    },
} as const;

export default function NavBar({ className }: NavBarProps) {
    const pathname = usePathname();
    const { lang } = useLanguage();
    const [footerVisibility, setFooterVisibility] = useState({
        pathname: "",
        visible: false,
    });
    const activeHref =
        items.find((item) =>
            pathname === item.href || pathname.startsWith(`${item.href}/`)
        )?.href ?? null;
    const themeKey =
        pathname === "/about" || pathname.startsWith("/about/")
            ? "about"
            : pathname === "/projects" || pathname.startsWith("/projects/")
                ? "projects"
                : "contact";
    const theme = routeThemes[themeKey];
    const [cursor, setCursor] = useState({ x: 0, y: 0 });
    const [hoveredHref, setHoveredHref] = useState<string | null>(null);
    const [focusedHref, setFocusedHref] = useState<string | null>(null);
    const highlightedHref = focusedHref ?? hoveredHref ?? activeHref;
    const hoveredItem = items.find((item) => item.href === hoveredHref);
    const hoveredLabel = hoveredItem
        ? lang === "fr" ? hoveredItem.fr : hoveredItem.en
        : null;
    const isContactFooterVisible =
        pathname === "/contact"
        && footerVisibility.pathname === pathname
        && footerVisibility.visible;

    useEffect(() => {
        if (pathname !== "/contact") {
            return;
        }

        const scroller = document.querySelector<HTMLElement>("[data-contact-scroll]");
        const footer = scroller?.querySelector<HTMLElement>("[data-contact-footer]");
        if (!scroller || !footer) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry) {
                    setFooterVisibility({
                        pathname,
                        visible: entry.isIntersecting,
                    });
                }
            },
            {
                root: scroller,
                threshold: 0.1,
            },
        );

        observer.observe(footer);
        return () => observer.disconnect();
    }, [pathname]);

    if (pathname === "/" || isContactFooterVisible) {
        return null;
    }

    return (
        <nav
            aria-label={lang === "fr" ? "Navigation principale" : "Main navigation"}
            className={`relative h-[min(772px,calc(100dvh-32px),53.61vw)] w-[min(161px,11.18vw)] max-md:h-[88px] max-md:w-[min(380px,calc(100vw-24px))] ${className ?? ""}`}
            onPointerMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                setCursor({
                    x: event.clientX - rect.left,
                    y: event.clientY - rect.top,
                });
            }}
            onPointerLeave={() => setHoveredHref(null)}
        >
            <ul
                className={`relative flex h-full w-full flex-col items-center rounded-[100px] border-2 px-4 py-[clamp(16px,3.33vw,48px)] backdrop-blur-[6px] max-md:flex-row max-md:justify-around max-md:px-2 max-md:py-0 ${theme.container}`}
            >
                {items.map((item, index) => {
                    const label = lang === "fr" ? item.fr : item.en;
                    const isActive = item.href === activeHref;
                    const isHighlighted = item.href === highlightedHref;
                    const positionClass = [
                        "top-[14.12%]",
                        "top-[41.84%]",
                        "top-[77.59%]",
                    ][index];
                    const itemSize =
                        item.href === "/about"
                            ? "size-[clamp(48px,6.67vw,96px)]"
                            : "size-[clamp(48px,7.64vw,110px)]";

                    return (
                        <li
                            className={`absolute left-1/2 -translate-x-1/2 max-md:relative max-md:left-auto max-md:top-auto max-md:translate-x-0 ${positionClass}`}
                            key={item.href}
                            onPointerEnter={() => setHoveredHref(item.href)}
                        >
                            <Image
                                alt=""
                                aria-hidden="true"
                                className={`pointer-events-none absolute left-1/2 top-1/2 z-0 h-[clamp(58px,10.07vw,145px)] w-[clamp(58px,10.07vw,145px)] max-w-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 ease-out motion-reduce:transition-none max-md:h-[58px] max-md:w-[58px] ${
                                    isHighlighted ? "opacity-100" : "opacity-0"
                                }`}
                                height={58}
                                src="/nav/active-glow.svg"
                                width={58}
                            />
                            <Link
                                aria-current={item.href === activeHref ? "page" : undefined}
                                aria-label={label}
                                className={`relative z-10 flex ${itemSize} items-center justify-center rounded-full border border-current transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose motion-reduce:transition-none max-md:size-[68px] ${theme.foreground} ${isActive ? theme.active : theme.hover}`}
                                href={item.href}
                                onBlur={() => setFocusedHref(null)}
                                onFocus={() => setFocusedHref(item.href)}
                            >
                                <Image
                                    alt=""
                                    aria-hidden="true"
                                    className="size-[clamp(32px,4.44vw,64px)] max-md:size-12"
                                    height={64}
                                    src={iconSources[item.icon]}
                                    style={{ filter: theme.iconFilter }}
                                    width={64}
                                />
                            </Link>
                        </li>
                    );
                })}
            </ul>
            {hoveredLabel && (
                <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute z-20 whitespace-nowrap rounded-full px-3 py-1 text-xs shadow-lg ${theme.tooltip}`}
                    style={{ left: cursor.x + 12, top: cursor.y + 12 }}
                >
                    {hoveredLabel}
                </span>
            )}
        </nav>
    );
}
