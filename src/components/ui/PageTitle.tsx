"use client";

import localFont from "next/font/local";

const MissFajardose = localFont({
    src: "../../assets/MissFajardose-Regular.ttf",
});

const NotoSans = localFont({
    src: "../../assets/NotoSans-VariableFont_wdth,wght.ttf",
});

interface PageTitleProps {
    title: string;
    accent1?: string;
    accent2?: string;
    className?: string;
}

export default function PageTitle({
    title,
    accent1,
    accent2,
    className = "",
}: PageTitleProps) {
    return (
        <h1
            className={`${NotoSans.className} text-rose text-[clamp(2.5rem,min(8.68vw,13dvh),125px)] font-medium uppercase leading-[clamp(30px,min(3.2vw,5dvh),46px)] tracking-[clamp(-16.25px,-1.13vw,-4px)] ${className}`}
        >
            *
            {accent1 && (
                <span className={`${MissFajardose.className} normal-case`}>
                    {accent1}
                </span>
            )}
            {title}
            {accent2 && (
                <span
                    className={`${MissFajardose.className} normal-case tracking-[-0.48px]`}
                >
                    {accent2}
                </span>
            )}
        </h1>
    );
}
