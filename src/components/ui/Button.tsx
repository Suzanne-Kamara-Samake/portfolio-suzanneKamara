import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import localFont from 'next/font/local'
const KronaOne = localFont({
  src: '../../assets/KronaOne-Regular.ttf',
})


import Icons from "./Icon";

const buttonVariants = cva(
    "h-16 px-8 py-2.5 rounded-[53px]  inline-flex justify-center items-center  text-2xl font-normal font-['Krona_One'] uppercase line-clamp-1  "
    , {
  variants: {
    variant: {
        rainbow:"bg-[image:var(--rainbow)] backdrop-blur-[2px] text-rose",
        active:"",
        ghost:"",
      }
  },

  defaultVariants: {
    variant: "active",
  },
});

export type buttonType = 'download' | 'cta'|'submit';

interface ButtonBaseProps extends VariantProps<typeof buttonVariants> {
    label:string;
    Btype?:buttonType;
    className?:string
    icon?: React.ReactNode;
}

type ButtonProps = ButtonBaseProps & (
    | {
        href: string;
        target?: React.HTMLAttributeAnchorTarget;
        rel?: string;
        download?: boolean | string;
        "aria-label"?: string;
    }
    | ({
        href?: undefined;
    } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps | "children">)
);

function getButtonClassName(
    variant: VariantProps<typeof buttonVariants>["variant"],
    className?: string,
) {
    return `${cn(buttonVariants({ variant }), className)} ${KronaOne.className} flex flex-row`;
}

function ButtonContent({
    label,
    Btype,
    icon,
}: Pick<ButtonBaseProps, "label" | "Btype" | "icon">) {
    const iconContent = icon
        ?? (Btype === "download"
            ? <Icons name="download" className="ml-2 h-4 w-4" />
            : Btype === "cta"
                ? <Icons name="arrow-bottom" className="ml-2 h-9 w-9" />
                : Btype === "submit"
                    ? <Icons name="arrow-right" className="ml-2 h-4 w-4" />
                    : null);
    const content = (
        <>
            <span>{label}</span>
            {iconContent && (
                <span aria-hidden="true" className="inline-flex items-center">
                    {iconContent}
                </span>
            )}
        </>
    );

    return content;
}

export default function Button(props: ButtonProps) {
    if (props.href) {
        return (
            <a
                aria-label={props["aria-label"]}
                className={getButtonClassName(props.variant, props.className)}
                download={props.download}
                href={props.href}
                rel={props.rel}
                target={props.target}
            >
                <ButtonContent
                    Btype={props.Btype}
                    icon={props.icon}
                    label={props.label}
                />
            </a>
        );
    }

    const { variant, label, Btype, className, icon, ...buttonAttributes } = props;

    return (
        <button
            className={getButtonClassName(variant, className)}
            {...buttonAttributes}
        >
            <ButtonContent Btype={Btype} icon={icon} label={label} />
        </button>
    );
}