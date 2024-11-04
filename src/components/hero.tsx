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
      className='mt-24 pt-10 pb-28 bg-wave-1 bg-no-repeat bg-cover'>
      <PageContent>
        <div className='flex flex-col items-center gap-12'>
          <div className='flex flex-col items-center gap-6 text-center'>
            <h1 className='font-red-hat-display text-3xl font-black uppercase text-primary-violet'>
              Bar da Begin
            </h1>
            <p className='text-7xl font-red-hat-display text-primary-violet'>
              <strong>Open bar de drinks + chopp</strong> no seu evento por{" "}
              <strong>R$49,90 por pessoa!</strong>
            </p>
          </div>
          <CTAButton href='#'>Saiba mais</CTAButton>
        </div>
        <div className='flex gap-6 justify-between'>
          <Image
            src='/img/hero/red_drink.svg'
            alt='Drink de frutas vermelhas'
            width={274}
            height={320}
            className='relative -top-32'
          />
          <Image
            src='/img/hero/balcao.svg'
            alt='Drink de frutas vermelhas'
            width={654}
            height={551}
            className='relative top-8'
          />
          <Image
            src='/img/hero/red_light_drink.svg'
            alt='Drink de frutas vermelhas'
            width={293}
            height={320}
            className='relative top-14 left-10 z-40'
          />
        </div>
      </PageContent>
      <div className='absolute flex -ml-2 rotate-[5.657deg] bg-lemon text-primary-violet font-medium p-4 -mt-36 w-[101vw] z-[10] shadow-xl overflow-hidden'>
        <div className='flex justify-between items-center whitespace-nowrap animate-marquee w-full gap-12 will-change-transform'>
          <div className='flex justify-between w-full gap-20 text-3xl font-red-hat-display'>
            {generateSpans(40)}
          </div>
        </div>
      </div>
    </section>
  );
}
