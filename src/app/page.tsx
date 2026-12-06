"use client"

import localFont from 'next/font/local'
const MissFajardose = localFont({
  src: '../assets/MissFajardose-Regular.ttf',
})

const NotoSans = localFont({
  src:'../assets/NotoSans-VariableFont_wdth,wght.ttf'
})

const KronaOne = localFont({
  src: '../assets/KronaOne-Regular.ttf',
})

import { useRouter } from "next/navigation";
import Link from "next/link";
import Paragraph from "../components/ui/Paragraph";
import Button from "../components/ui/Button";
import Toggle from "../components/ui/Toggle";
import Character from "../components/Character";
import Computa from "../components/Computa";
import HoverLabel from "../components/HoverLabels";
import OrbPlanet from "../assets/OrbPlanet.png";
import { useLanguage } from "../components/LanguageProvider";


export default function Home() {
  const router = useRouter();
  const { lang, setLang } = useLanguage();
  return( 
  <main className="relative h-[100dvh] overflow-hidden bg-[image:var(--bg-header)] text-white" data-node-id="138:129">
    <div
      className="absolute inset-x-0 bottom-0 h-[33vh] min-h-[440px] bg-top bg-no-repeat bg-cover"
      style={{ backgroundImage: `url(${OrbPlanet.src})` }}
    />
    {/* <div className="absolute inset-x-0 bottom-0 h-[33vh] min-h-[220px] bg-[radial-gradient(ellipse_at_68%_100%,#faeb6c_0%,#f9dcdc_40%,#ace5ea_72%,transparent_73%)]" /> */}
    <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col px-6 py-6 lg:px-[4.3vw] lg:py-[2vw] max-md:gap-[1.5dvh] max-md:px-3 max-md:py-[1.5dvh]">
      <div className="flex justify-start">
        <Toggle className="max-md:h-12 max-md:w-[84px] max-md:text-sm" value={lang} onChange={setLang} />
      </div>
      <header className="absolute right-[8%] top-[8%] text-right max-md:relative max-md:right-auto max-md:top-auto max-md:mt-2">
        <span className={`${MissFajardose.className} block text-[clamp(3rem,min(13.89vw,18dvh),12.5rem)] leading-[.65] text-white max-md:text-[clamp(1.75rem,10vw,3rem)]`}>Suzanne</span>
        <span className={`${NotoSans.className} block text-[clamp(3rem,min(13.89vw,18dvh),12.5rem)] font-medium leading-[.9] text-white max-md:text-[clamp(1.75rem,10vw,3rem)]`}>kamara</span>
        <span className={`${KronaOne.className} absolute -right-14 top-12 text-[clamp(3rem,min(18.05vw,30dvh),260px)] leading-none text-rose max-md:right-0 max-md:top-4 max-md:text-[clamp(2rem,10vw,3rem)]`}>*</span>
      </header>
      <section className="absolute left-[4.5%] top-[40.5%] z-10 w-[44.9%] max-w-[646px] max-md:relative max-md:left-auto max-md:top-auto max-md:w-full">
        <Paragraph className="text-[clamp(1rem,min(2.2vw,3dvh),2rem)] leading-[1.15] max-md:text-[clamp(0.75rem,3.8vw,1.1rem)]">
          {lang === "fr"
            ? "Bienvenue sur le portfolio d'une étudiante aspirant à faire du développement web son métier. Je vous invite à en découvrir plus sur moi en cliquant sur le bouton en dessous, ou, sur l'ordinateur ou le personnage à droite. Bonne visite !..."
            : "Welcome to the portfolio of a student aspiring to make web development her profession. I invite you to learn more about me by clicking on the button below, or, on the computer or the character on the right. Enjoy your visit! ..."}
        </Paragraph>
        <Button
          variant="rainbow"
          label={
            lang === "fr" ? "En savoir plus sur moi" : "Learn more about me"
          }
          Btype="cta"
          className="mt-7 gap-9.5 px-8 py-2.5 max-md:mt-2 max-md:h-[min(9dvh,48px)] max-md:gap-2 max-md:px-4 max-md:text-[clamp(0.65rem,3vw,0.875rem)]"
          onClick={() => router.push("/about")}
        />
      </section>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 left-0 z-20 h-[42%] max-md:relative max-md:inset-auto max-md:mt-auto max-md:flex max-md:min-h-0 max-md:items-end max-md:justify-center max-md:gap-3">
        <div className="absolute bottom-2 right-[2%] w-[30%] max-md:relative max-md:bottom-auto max-md:right-auto max-md:w-[min(50%,34dvh)]">
          <Link
            aria-label="About Me"
            className="group pointer-events-auto relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"
            href="/about"
          >
            <Character className="w-full relative z-50" />
            <HoverLabel
              className="pointer-events-none absolute left-1/2 top-[-42px] z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-6 py-[9px] font-krona-one text-[clamp(0.975rem,1.5vw,1.3125rem)] uppercase text-rose opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-[10px] after:border-t-[10px] after:border-x-transparent after:border-t-black/70 after:content-['']"
              label="About Me"
            />
          </Link>
        </div>
        <div className="absolute bottom-9 right-[20%] z-10 w-[25%] max-md:relative max-md:bottom-auto max-md:right-auto max-md:w-[min(50%,34dvh)]">
          
          <Link
            aria-label="Mes Projets"
            className="group pointer-events-auto relative block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose"
            href="/projects"
          >
            <Computa  />
            <HoverLabel
              className="pointer-events-none absolute left-1/2 top-[-42px] z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-6 py-[9px] font-krona-one text-[clamp(0.975rem,1.5vw,1.3125rem)] uppercase text-rose opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-x-[10px] after:border-t-[10px] after:border-x-transparent after:border-t-black/70 after:content-['']"
              label="Mes Projets"
            />
          </Link>
        </div>
      </div>
    </div>
  </main>) ;
}
