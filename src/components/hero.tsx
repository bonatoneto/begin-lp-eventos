import Image from "next/image";
import { CTAButton } from "./ctaButton";
import { PageContent } from "./pageContent";

export function Hero() {
  const texts = [
    "A PARTIR DE 25 PESSOAS*",
    "CURITIBA E REGIÃO",
    "4 HORAS DE OPEN BAR",
  ];

  const generateSpans = (count: number) => {
    const spans = [];
    let lastText = null;
    for (let i = 0; i < count; i++) {
      let nextText = texts[i % texts.length];
      if (nextText === lastText) {
        nextText = texts[(i + 1) % texts.length];
      }
      spans.push(<span key={i}>{nextText}</span>);
      lastText = nextText;
    }
    return spans;
  };

  return (
    <section
      id='hero'
      className='mt-20 md:mt-24 pt-10 pb-6 md:pb-28 bg-wave-1-mobile md:bg-wave-1 bg-no-repeat bg-cover'>
      <PageContent>
        <div className='flex flex-col items-center gap-7 md:gap-12'>
          <div className='flex flex-col items-center gap-6 text-center'>
            <h1 className='font-red-hat-display text-base md:text-3xl font-black uppercase text-primary-violet'>
              Bar da Begin
            </h1>
            <p className='text-3xl md:text-7xl font-red-hat-display text-primary-violet'>
              <strong>Open bar de drinks + chopp</strong> no seu evento por{" "}
              <strong>R$49,90 por pessoa!</strong>
            </p>
          </div>
          <CTAButton href='#form'>Saiba mais</CTAButton>
        </div>
        <div className='flex gap-6 justify-center xl:justify-between'>
          <Image
            src='/img/hero/red_drink.svg'
            alt='Drink de frutas vermelhas'
            width={274}
            height={320}
            className='hidden xl:block relative -top-32'
            priority
          />
          <Image
            src='/img/hero/balcao.svg'
            alt='Mesa de drinks'
            width={654}
            height={551}
            className='hidden md:block relative top-8'
            priority
          />
          <Image
            src='/img/hero/balcao-mobile.svg'
            alt='Mesa de drinks'
            width={288}
            height={258}
            className='block md:hidden'
            priority
          />
          <Image
            src='/img/hero/red_light_drink.svg'
            alt='Drink de frutas vermelhas'
            width={293}
            height={320}
            className='hidden xl:block relative top-14 left-10 z-40'
            priority
          />
        </div>
      </PageContent>
      <div className='absolute flex -ml-2 rotate-[5.657deg] bg-lemon text-primary-violet font-medium p-2 md:p-4 -my-28 md:-mt-36 w-screen z-[10] overflow-hidden shadow-xl'>
        <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform'>
          <div className='flex justify-between w-full gap-6 md:gap-20 font-semibold text-xs md:text-3xl font-red-hat-display'>
            {generateSpans(40)}
          </div>
        </div>
      </div>
    </section>
  );
}
