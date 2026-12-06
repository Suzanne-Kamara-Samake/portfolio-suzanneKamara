import Image from "next/image";
import localFont from "next/font/local";

const MissFajardose = localFont({
    src: "../assets/MissFajardose-Regular.ttf",
});

interface FooterProps {
    message: string;
    children: React.ReactNode;
    action?: React.ReactNode;
    copyright?: React.ReactNode;
}

export default function Footer({
    message,
    children,
    action,
    copyright,
}: FooterProps) {
    return (
        <footer
            className="relative aspect-[1440/460] w-full shrink-0 overflow-hidden max-md:aspect-auto max-md:min-h-[480px]"
            data-contact-footer
            style={{
                backgroundImage:
                    "radial-gradient(ellipse at 50% 50%, #ACE5EA 0%, #F9DCDC 100%)",
            }}
        >
            <h2
                className={`${MissFajardose.className} absolute left-[3.55%] top-[4%] text-[clamp(36px,6.67vw,96px)] leading-[0.9] text-neutral-dioxazine-purple max-md:left-4 max-md:top-3 max-md:text-[clamp(34px,9vw,50px)]`}
            >
                {message}
            </h2>
            <div className="absolute left-[3.2%] top-[24.65%] aspect-[1348/5] w-[93.6%] max-md:left-[4%] max-md:top-[22%] max-md:w-[92%]">
                <Image
                    alt=""
                    aria-hidden="true"
                    fill
                    src="/footer/divider.svg"
                />
            </div>
            <ul
                aria-label="Réseaux sociaux"
                className="absolute left-0 top-[29.8%] grid h-[41%] w-[70%] grid-cols-3 grid-rows-2 items-start max-md:top-[28%] max-md:h-[43%] max-md:w-full max-md:grid-cols-2 max-md:grid-rows-3"
            >
                {children}
            </ul>
            {action && (
                <div className="absolute right-[3.5%] top-[51.1%] max-md:left-1/2 max-md:right-auto max-md:top-[76%] max-md:-translate-x-1/2">
                    {action}
                </div>
            )}
            {copyright && (
                <p className="absolute bottom-[9%] left-1/2 -translate-x-1/2 whitespace-nowrap font-noto-sans text-[clamp(14px,1.67vw,24px)] text-neutral-dioxazine-purple max-md:bottom-4 max-md:text-sm">
                    {copyright}
                </p>
            )}
        </footer>
    );
}
