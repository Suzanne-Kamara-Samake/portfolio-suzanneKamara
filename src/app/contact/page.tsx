import Image from "next/image";
import ContactForm from "../../components/ContactForm";
import Footer from "../../components/Footer";
import MotionReveal from "../../components/MotionReveal";
import LanguageToggle from "../../components/layout/LanguageToggle";
import Button from "../../components/ui/Button";
import PageTitle from "../../components/ui/PageTitle";
import Socials from "../../components/ui/Socials";
import StarGradient from "../../assets/StarGradient.svg";

const socialProfiles = [
    {
        label: "GitHub",
        href: "https://github.com/Suzanne-Kamara-Samake",
        icon: (
            <Image
                alt=""
                className="h-[clamp(30px,3.2vw,46px)] w-auto"
                height={45}
                src="/footer/github.svg"
                width={46}
            />
        ),
    },
    {
        label: "Linktree",
        href: "https://linktr.ee/suzanneKamara",
        icon: (
            <Image
                alt=""
                className="h-[clamp(27px,2.92vw,42px)] w-auto"
                height={42}
                src="/footer/linktree.svg"
                width={42}
            />
        ),
    },
    // {
    //     label: "Neocities",
    //     href: "https://example.com/neocities",
    // },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/suzanne-samake-029719272/",
        icon: (
            <Image
                alt=""
                className="h-[clamp(30px,3.2vw,46px)] w-auto"
                height={46}
                src="/footer/linkedin.svg"
                width={46}
            />
        ),
    },
    // {
    //     label: "Behance",
    //     href: "https://example.com/behance",
    //     icon: (
    //         <Image
    //             alt=""
    //             className="h-[clamp(27px,2.92vw,42px)] w-auto"
    //             height={42}
    //             src="/footer/behance.svg"
    //             width={37}
    //         />
    //     ),
    // },
];

export default function Contact() {
    return (
        <main
            className="relative h-[100dvh] w-full overflow-x-hidden overflow-y-auto bg-old-lace"
            data-contact-scroll
            tabIndex={0}
            aria-label="Page de contact avec pied de page"
        >
            <section
                className="relative flex h-[100dvh] w-full shrink-0 items-center justify-center overflow-hidden bg-old-lace max-md:items-start max-md:pt-2"
                style={{
                    backgroundImage:
                        "radial-gradient(ellipse 42% 34% at 68% 58%, rgba(249, 220, 220, 0.78), transparent 82%), radial-gradient(ellipse 32% 30% at 43% 58%, rgba(172, 229, 234, 0.76), transparent 82%), radial-gradient(ellipse 24% 26% at 87% 63%, rgba(172, 229, 234, 0.64), transparent 84%)",
                }}
            >
                <div
                    className="relative mx-auto aspect-[1440/964] w-[min(100vw,149.38dvh,1440px)] shrink-0 max-md:aspect-auto max-md:h-[calc(100dvh-112px)] max-md:min-h-0 max-md:w-full max-md:flex max-md:flex-col max-md:items-center max-md:gap-[1dvh] max-md:px-4"
                >
                    <div className="absolute left-[2.78%] top-[2.07%] z-20 max-md:relative max-md:left-auto max-md:top-auto max-md:self-start">
                        <LanguageToggle
                            appearance="contact"
                            className="max-md:h-12 max-md:w-[84px] max-md:text-sm"
                        />
                    </div>
                    <MotionReveal
                        className="absolute left-[70%] top-[26.2%] z-20 h-[11.5%] w-[29.2%] max-md:relative max-md:left-auto max-md:top-auto max-md:order-2 max-md:h-[min(10dvh,64px)] max-md:min-h-0 max-md:w-full max-md:max-w-[435px]"
                        delay={0.15}
                        direction="scale"
                    >
                        <a
                            className="flex h-full w-full rotate-[8deg] items-center justify-center rounded-[30px] bg-neutral-mimi-pink px-[1.4%] text-center font-noto-sans text-[clamp(16px,1.67vw,24px)] leading-normal text-neutral-dioxazine-purple whitespace-nowrap max-md:rotate-0 max-md:text-[clamp(0.7rem,3.4vw,1rem)]"
                            href="mailto:suzannekamara.pro@gmail.com"
                        >
                            suzannekamara.pro@gmail.com
                        </a>
                    </MotionReveal>

                    <MotionReveal
                        className="absolute left-[66.7%] top-[74.5%] z-20 h-[10%] w-[29.5%] max-md:relative max-md:left-auto max-md:top-auto max-md:order-3 max-md:h-[min(10dvh,64px)] max-md:min-h-0 max-md:w-full max-md:max-w-[435px]"
                        delay={0.3}
                        direction="scale"
                    >
                        <a
                            className="flex h-full w-full rotate-[-9deg] items-center justify-center rounded-[30px] bg-sunshine-yellow px-[1.4%] text-center font-noto-sans text-[clamp(16px,2.1vw,30px)] leading-normal text-neutral-dioxazine-purple whitespace-nowrap max-md:rotate-0 max-md:text-[clamp(0.7rem,3.4vw,1rem)]"
                            href="tel:+330769176317"
                        >
                            (+33) 07 69 17 63 17
                        </a>
                    </MotionReveal>

                    <div className="absolute left-[88.5%] top-[33%] z-30 h-[12%] w-[9%] rotate-[7deg] max-md:hidden">
                        <Image
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full"
                            src={StarGradient}
                        />
                    </div>

                    <div className="absolute left-[63.4%] top-[80.5%] z-30 h-[18%] w-[13.96%] rotate-[-3.23deg] max-md:hidden">
                        <Image
                            alt=""
                            aria-hidden="true"
                            className="h-full w-full"
                            src={StarGradient}
                        />
                    </div>

                    <ContactForm className="absolute left-[27.92%] top-[26.87%] z-10 h-[65.15%] w-[47.29%] max-md:relative max-md:left-auto max-md:top-auto max-md:order-4 max-md:h-[clamp(190px,41dvh,360px)] max-md:min-h-0 max-md:w-full max-md:max-w-[680px]" />

                    <MotionReveal
                        className="absolute left-[43.4%] top-[8.09%] z-10 w-max max-md:relative max-md:left-auto max-md:top-auto max-md:order-1 max-md:self-start"
                        delay={0.05}
                    >
                        <PageTitle
                            accent2="Me"
                            className="whitespace-nowrap max-md:whitespace-normal max-md:text-[clamp(1rem,6vw,2rem)] max-md:leading-none max-md:tracking-[-0.06em]"
                            title="contact "
                        />
                    </MotionReveal>
                </div>
            </section>
            <Footer
                action={
                    <Button
                        className="h-[clamp(56px,6.11vw,88px)] gap-[clamp(12px,1.39vw,20px)] rounded-[53px] bg-[#fff7dd] px-[clamp(20px,2.22vw,32px)] py-[10px] text-[clamp(18px,2.78vw,40px)] text-neutral-dioxazine-purple backdrop-blur-[2px] max-md:h-14 max-md:gap-3 max-md:px-5 max-md:py-2 max-md:text-lg"
                        download="CV - Suzanne KAMARA.pdf"
                        href="/cv.pdf"
                        icon={
                            <Image
                                alt=""
                                className="rotate-180"
                                height={31}
                                src="/footer/download.svg"
                                width={37}
                            />
                        }
                        label="Mon CV"
                        variant="active"
                    />
                }
                copyright="2026 ©Suzanne KAMARA"
                message="Merci pour votre visite!"
            >
                {socialProfiles.map(({ href, icon, label }) => (
                    <li className="min-w-0" key={label}>
                        <a
                            aria-label={label}
                            className="inline-flex max-w-full rounded-full px-[clamp(8px,3.05vw,44px)] py-[5px] font-noto-sans text-[clamp(18px,2.78vw,40px)] text-neutral-dioxazine-purple transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose max-md:px-2 max-md:text-[clamp(16px,4.6vw,20px)]"
                            href={href}
                            rel="noopener noreferrer"
                            target="_blank"
                        >
                            <Socials icon={icon} label={label} />
                        </a>
                    </li>
                ))}
            </Footer>
        </main>
    );
}