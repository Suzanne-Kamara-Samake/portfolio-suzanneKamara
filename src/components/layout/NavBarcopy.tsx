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

export default function NavBar({
     leng, 
     className 
    }: NavBarProps) {
    const pathname = usePathname();
    if (pathname === "/") {
        return null;
    }
    return (
        <nav
            aria-label={leng === "fr" ? "Navigation principale" : "Main navigation"}
            className={`relative h-[min(815px,calc(100dvh-32px))] w-[270px] max-md:h-[88px] max-md:w-[min(380px,calc(100vw-24px))] ${className ?? ""}`}
        >
             <ul className="absolute inset-0 flex flex-col items-center space-between max-md:flex max-md:justify-around max-md:px-2">
                {items.map((item) => {
                    const label = leng === "fr" ? item.fr : item.en;

                    return (
                        <li className="relative " key={item.href}>
                            <Link
                                aria-current={item.href === pathname ? "page" : undefined}
                                aria-label={label}
                               className="flex h-[min(100%,88px)] w-[min(100%,270px)] items-center justify-center gap-2 rounded-full px-4 text-[clamp(10px,1vw,14px)] uppercase text-white/80 transition-colors duration-300 ease-out hover:text-white/100 focus:text-white/100 focus:outline-none max-md:h-full max-md:w-full"
                                href={item.href}
                            >
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
