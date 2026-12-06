import Image from "next/image";
import localFont from "next/font/local";

const AnonymousPro = localFont({
    src: "../../assets/AnonymousPro-Regular.ttf",
});

interface TextBubbleProps {
    content: React.ReactNode;
    className?: string;
}

export default function TextBubble(
    { content, className }: TextBubbleProps,
) {
    return (
        <div
            className={`backdrop-blur-[2px] relative aspect-[543/406] ${className}`}
            data-name="Dialog box"
        >
            <Image
                alt=""
                className="absolute -left-[5.53%] top-0 h-full w-[105.53%] max-w-none"
                height={406}
                src="/text-bubble.svg"
                width={573}
            />
            <p
                className={`${AnonymousPro.className} absolute left-[-1.1%] top-[19.48%] m-0 w-[96.7%] text-[clamp(10px,min(1.67vw,2.5dvh),24px)] leading-[normal] text-neutral-dioxazine-purple`}
            >
                {content}
            </p>
        </div>
    );
}