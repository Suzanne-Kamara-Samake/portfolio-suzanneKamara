"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface NavBarProps {
    leng: "fr" | "en";
    className?: string;
}

const items = [
    { href: "/", fr: "Accueil", en: "Home", icon: "home" },
    { href: "/about", fr: "À propos", en: "About me", icon: "user" },
    { href: "/projects", fr: "Projets", en: "Projects", icon: "projects" },
    { href: "/contact", fr: "Contact", en: "Contact", icon: "contact" },
] as const;

const iconSources = {
    user: "/nav/icon-user.svg",
    projects: "/nav/icon-projects.svg",
    contact: "/nav/icon-contact.svg",
} as const;

export default function NavBar({ leng, className }: NavBarProps) {
    const pathname = usePathname();
    const [hoveredHref, setHoveredHref] = useState<string | null>(null);
    const [focusedHref, setFocusedHref] = useState<string | null>(null);

    if (pathname === "/") {
        return null;
    }

    const activeHref = items.find((item) => item.href === pathname)?.href ?? null;
    const highlightedHref = focusedHref ?? hoveredHref ?? activeHref;
    const highlightedIndex = items.findIndex((item) => item.href === highlightedHref);
    const highlightedItem = items[highlightedIndex];

    return (
        <nav
            aria-label={leng === "fr" ? "Navigation principale" : "Main navigation"}
            className={`relative h-[min(815px,calc(100dvh-32px))] w-[270px] max-md:h-[88px] max-md:w-[min(380px,calc(100vw-24px))] ${className ?? ""}`}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[161px] rounded-full border-2 border-white/80 bg-white/20 backdrop-blur-[6px] max-md:inset-0 max-md:h-full max-md:w-full"
            />

            {highlightedIndex >= 0 && (
                <>
                    <Image
                        aria-hidden="true"
                        alt=""
                        className="pointer-events-none absolute left-[8px] hidden -translate-y-1/2 transition-[top] duration-300 ease-out md:block motion-reduce:transition-none"
                        height={145}
                        src="/nav/active-glow.svg"
                        style={{ top: `${((highlightedIndex + 0.5) / items.length) * 100}%` }}
                        width={145}
                    />
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[82px] z-20 hidden -translate-y-1/2 items-center gap-1 transition-[top] duration-300 ease-out md:flex motion-reduce:transition-none"
                        style={{ top: `${((highlightedIndex + 0.5) / items.length) * 100}%` }}
                    >
                        <Image alt="" height={36} src="/nav/cursor.svg" width={36} />
                        <span className="font-krona-one whitespace-nowrap text-[clamp(10px,1vw,14px)] uppercase text-rose">
                            {leng === "fr" ? highlightedItem.fr : highlightedItem.en}
                        </span>
                    </div>
                </>
            )}

            <ul className="absolute inset-0 flex flex-row items-center space-between max-md:flex max-md:justify-around max-md:px-2">
                {items.map((item) => {
                    const label = leng === "fr" ? item.fr : item.en;
                    const isHighlighted = highlightedHref === item.href;

                    return (
                        <li className="relative" key={item.href}>
                            <Link
                                aria-current={item.href === pathname ? "page" : undefined}
                                aria-label={label}
                                className={`relative z-10 flex size-[96px] items-center justify-center rounded-full border border-white transition-colors duration-200 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose motion-reduce:transition-none max-md:size-[68px] ${
                                    isHighlighted ? "bg-white/15" : ""
                                }`}
                                href={item.href}
                                onBlur={() => setFocusedHref(null)}
                                onFocus={() => setFocusedHref(item.href)}
                                onMouseEnter={() => setHoveredHref(item.href)}
                                onMouseLeave={() => setHoveredHref(null)}
                            >
                                {item.icon === "home" ? (
                                    <svg
                                        aria-hidden="true"
                                        className="size-16"
                                        fill="none"
                                        viewBox="0 0 64 64"
                                    >
                                        <path
                                            d="m8 29 24-20 24 20v25a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V29Z"
                                            stroke="white"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="4"
                                        />
                                        <path
                                            d="M24 56V38h16v18"
                                            stroke="white"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="4"
                                        />
                                    </svg>
                                ) : (
                                    <Image
                                        alt=""
                                        aria-hidden="true"
                                        height={64}
                                        src={iconSources[item.icon]}
                                        width={64}
                                    />
                                )}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
