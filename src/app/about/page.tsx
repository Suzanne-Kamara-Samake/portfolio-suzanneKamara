"use client"

import Image from "next/image";
import RadialBackgrond from "../../assets/RadialBackground.png";
import StarFace from "../../assets/StarFace.png";
import PageTitle from "../../components/ui/PageTitle";
import Toggle from "../../components/ui/Toggle";
import TextBubble from "../../components/ui/TextBubble";
import MotionReveal from "../../components/MotionReveal";
import { useLanguage } from "../../components/LanguageProvider";


export default function About() {
  const { lang, setLang } = useLanguage();
  return (
    <main className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-non-photo-blue max-md:items-start max-md:pt-2">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${RadialBackgrond.src})` }}
      />
      <div
        className="relative z-10 mx-auto aspect-[1440/930] w-[min(100vw,154.84dvh,1440px)] shrink-0 max-md:aspect-auto max-md:h-[calc(100dvh-112px)] max-md:min-h-0 max-md:w-full max-md:flex max-md:flex-col max-md:items-center max-md:gap-[1dvh] max-md:px-4"
      >
        <div className="flex justify-start top-[4%] relative">
                <Toggle className="max-md:h-12 max-md:w-[84px] max-md:text-sm" value={lang} onChange={setLang} />
              </div>
        <MotionReveal
          className="absolute left-[calc(50%+7.29%)] top-[8.39%] z-20 w-max max-md:relative max-md:left-auto max-md:top-auto max-md:self-start"
          delay={0.05}
        >
          <PageTitle
            accent1=""
            accent2="Me"
            className="whitespace-nowrap max-md:whitespace-normal max-md:text-[clamp(1rem,6vw,2rem)] max-md:leading-none max-md:tracking-[-0.06em]"
            title="About "
          />
        </MotionReveal>
        <MotionReveal
          className="absolute left-[20%] top-[20%] z-20 aspect-[543/406] w-[50%] max-md:relative max-md:left-auto max-md:top-auto max-md:h-[min(29dvh,175px)] max-md:aspect-auto max-md:w-[min(90vw,234px)] max-md:flex-none"
          delay={0.15}
          direction="left"
        >
          <TextBubble
            className="h-full w-full"
            content={
              lang === "fr"
                ? "Je m'appelle suzanne kamara, et cela fait plusieurs années que j'ai choisi la voie du développement web. J'ai commencé en ayant une appétance pour le web design, mais me suis dirigé vers developpement web fullstack. Ma formation me permet une polyvalence qui me rend apte à intervenir à différents niveaux de la création d'un site web, de la conception à la mise en ligne. Quand je ne code pas j'aime me promener dans la nature, lire, écouter de la musique et des essais vidéo, et l'art. C'est justement mon envie de créativité qui m'a poussé dans le milieu de l'informatique. On peut tout créer avec un ordinateur (et un peu de code), encore faut t'il savoir comment faire."
                : "My name is Suzanne Kamara, and I have chosen the path of web development for several years. I started with an interest in web design but moved towards full-stack web development. My training allows me to be versatile, making me capable of intervening at different levels of website creation, from conception to deployment. When I'm not coding, I enjoy walking in nature, reading, listening to music and video essays, and art. It is precisely my desire for creativity that led me into the field of computer science. With a computer (and a bit of code), you can create anything; you just need to know how to do it."
            }
          />
        </MotionReveal>
        <MotionReveal
          className="absolute left-[65%] top-[40%] z-10 w-[45.63%] max-md:relative max-md:left-auto max-md:top-auto max-md:w-fit max-md:max-w-[88vw] max-md:flex-none"
          delay={0.3}
          direction="scale"
        >
          <Image
            alt=""
            className="block h-auto w-full max-md:h-[min(31dvh,190px)] max-md:w-auto max-md:max-w-[88vw]"
            priority
            sizes="(max-width: 767px) 88vw, 45.63vw"
            src={StarFace}
          />
        </MotionReveal>
      </div>
    </main>
  );
}