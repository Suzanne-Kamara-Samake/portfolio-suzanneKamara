"use client";

import { useLanguage } from "../LanguageProvider";
import Toggle, { type ToggleAppearance } from "../ui/Toggle";

interface LanguageToggleProps {
    appearance: ToggleAppearance;
    className?: string;
}

export default function LanguageToggle({
    appearance,
    className,
}: LanguageToggleProps) {
    const { lang, setLang } = useLanguage();

    return (
        <Toggle
            appearance={appearance}
            className={className}
            onChange={setLang}
            value={lang}
        />
    );
}
