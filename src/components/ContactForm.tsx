"use client";

import { motion, useReducedMotion } from "motion/react";
import Button from "./ui/Button";
import { useLanguage } from "./LanguageProvider";

interface ContactFormProps {
    className?: string;
}

export default function ContactForm({ className }: ContactFormProps) {
    const { lang } = useLanguage();
    const shouldAnimate = useReducedMotion() === false;
    const copy = lang === "fr"
        ? {
            formLabel: "Formulaire de contact indisponible",
            email: "E-mail",
            subject: "Objet",
            message: "Message",
            submit: "Envoyer",
            unavailable: "FORMULAIRE INDISPONIBLE POUR LE MOMENT !",
        }
        : {
            formLabel: "Contact form currently unavailable",
            email: "Email",
            subject: "Subject",
            message: "Message",
            submit: "Send",
            unavailable: "CONTACT FORM CURRENTLY UNAVAILABLE!",
        };

    return (
        <motion.form
            aria-label={copy.formLabel}
            animate={{ opacity: 1, y: 0 }}
            className={`relative overflow-visible bg-neutral-dioxazine-purple/45 backdrop-blur-[4px] max-md:flex max-md:flex-col max-md:gap-[0.5dvh] max-md:p-2 ${className ?? ""}`}
            initial={{ opacity: 0, y: 14 }}
            transition={{
                duration: shouldAnimate ? 0.45 : 0,
                ease: "easeOut",
            }}
        >
            <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-[0.15%] top-[-0.5%] h-[20.1%] w-[99.4%] overflow-hidden bg-transparent max-md:relative max-md:left-auto max-md:top-auto max-md:h-[14%] max-md:w-full"
                initial={{ opacity: 0, y: 10 }}
                transition={{
                    delay: shouldAnimate ? 0.1 : 0,
                    duration: shouldAnimate ? 0.35 : 0,
                    ease: "easeOut",
                }}
            >
                <label
                    className="absolute left-[7.83%] top-[29.4%] font-krona-one text-[clamp(12px,1.67vw,24px)] uppercase text-neutral-white/45 max-md:left-2 max-md:top-0 max-md:text-[clamp(0.55rem,2.5vw,0.75rem)]"
                    htmlFor="contact-email"
                >
                    {copy.email}
                </label>
                <input
                    className="absolute left-[7.83%] top-[70.6%] h-[20%] w-[83.2%] border-0 border-b-2 border-neutral-white/35 bg-transparent px-0 font-krona-one text-[clamp(12px,1.25vw,18px)] text-neutral-white/45 outline-none max-md:bottom-0 max-md:left-2 max-md:top-auto max-md:h-[45%] max-md:w-[calc(100%-16px)] max-md:text-[clamp(0.6rem,2.5vw,0.8rem)]"
                    disabled
                    id="contact-email"
                    name="email"
                    required
                    type="email"
                />
            </motion.div>

            <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-[0.15%] top-[21.7%] h-[20.1%] w-[99.4%] overflow-hidden bg-transparent max-md:relative max-md:left-auto max-md:top-auto max-md:h-[14%] max-md:w-full"
                initial={{ opacity: 0, y: 10 }}
                transition={{
                    delay: shouldAnimate ? 0.22 : 0,
                    duration: shouldAnimate ? 0.35 : 0,
                    ease: "easeOut",
                }}
            >
                <label
                    className="absolute left-[7.83%] top-[29.4%] font-krona-one text-[clamp(12px,1.67vw,24px)] uppercase text-neutral-white/45 max-md:left-2 max-md:top-0 max-md:text-[clamp(0.55rem,2.5vw,0.75rem)]"
                    htmlFor="contact-object"
                >
                    {copy.subject}
                </label>
                <input
                    className="absolute left-[7.83%] top-[70.6%] h-[20%] w-[83.2%] border-0 border-b-2 border-neutral-white/35 bg-transparent px-0 font-krona-one text-[clamp(12px,1.25vw,18px)] text-neutral-white/45 outline-none max-md:bottom-0 max-md:left-2 max-md:top-auto max-md:h-[45%] max-md:w-[calc(100%-16px)] max-md:text-[clamp(0.6rem,2.5vw,0.8rem)]"
                    disabled
                    id="contact-object"
                    name="subject"
                    required
                    type="text"
                />
            </motion.div>

            <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-[0.15%] top-[44%] h-[53.5%] w-[99.4%] overflow-hidden bg-transparent max-md:relative max-md:left-auto max-md:top-auto max-md:h-[43%] max-md:w-full"
                initial={{ opacity: 0, y: 10 }}
                transition={{
                    delay: shouldAnimate ? 0.34 : 0,
                    duration: shouldAnimate ? 0.35 : 0,
                    ease: "easeOut",
                }}
            >
                <label
                    className="absolute left-[8.56%] top-[11.6%] font-krona-one text-[clamp(12px,1.67vw,24px)] uppercase text-neutral-white/45 max-md:left-2 max-md:top-1 max-md:text-[clamp(0.55rem,2.5vw,0.75rem)]"
                    htmlFor="contact-message"
                >
                    {copy.message}
                </label>
                <textarea
                    className="absolute left-[8.56%] top-[27.1%] h-[60%] w-[82.9%] resize-none border-0 border-t-2 border-neutral-white/35 bg-transparent pt-2 font-krona-one text-[clamp(12px,1.25vw,18px)] text-neutral-white/45 outline-none max-md:left-2 max-md:top-6 max-md:h-[calc(100%-32px)] max-md:w-[calc(100%-16px)] max-md:text-[clamp(0.6rem,2.5vw,0.8rem)]"
                    disabled
                    id="contact-message"
                    name="message"
                    required
                />
            </motion.div>

            <Button
                Btype="submit"
                className="absolute left-1/2 top-[63.8%] h-[14%] w-[36%] -translate-x-1/2 whitespace-nowrap bg-neutral-black/40 px-2 text-[clamp(14px,1.67vw,24px)] leading-none text-neutral-white/40 max-md:relative max-md:left-auto max-md:top-auto max-md:mt-0 max-md:h-[14%] max-md:min-h-0 max-md:w-fit max-md:translate-x-0 max-md:self-center max-md:px-4 max-md:text-[clamp(0.6rem,2.5vw,0.8rem)]"
                disabled
                label={copy.submit}
                type="submit"
                variant="active"
            />

            <div
                aria-live="polite"
                className="pointer-events-none absolute left-[-4%] top-[39%] z-20 flex h-[18%] w-[108%] rotate-[-7.5deg] items-center justify-center whitespace-nowrap rounded-[28px] bg-rose/95 px-4 text-center font-noto-sans text-[clamp(12px,1.45vw,24px)] font-bold text-neutral-white shadow-md max-md:left-[2%] max-md:top-[40%] max-md:h-[18%] max-md:w-[96%] max-md:px-1 max-md:text-[clamp(0.55rem,2.7vw,0.875rem)]"
            >
                {copy.unavailable}
            </div>
        </motion.form>
    );
}