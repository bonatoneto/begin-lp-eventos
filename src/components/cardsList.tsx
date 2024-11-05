import Image from "next/image";
import { PageContent } from "./pageContent";

const listTexts = [
  {
    text: "Se preocupar com o trabalho de comprar e organizar as bebidas.",
  },
  {
    text: "Ficar pensando se a quantidade de bebidas que você comprou dará pra todo mundo.",
  },
  {
    text: "Ficar perdendo tempo de festa para preparar caipirinha pra todo mundo.",
  },
  {
    text: "Lotar o congelador com cerveja quente que a galera levou.",
  },
];

export function CardsList() {
  return (
    <section
      id='benefits'
      className='pb-10 md:pb-40 bg-wave-2-mobile md:bg-wave-2 bg-contain bg-no-repeat'>
      <PageContent>
        <div className='flex flex-col items-center w-full pt-4'>
          <div className='w-full max-w-[680px] z-30'>
            <h2 className='font-red-hat-display text-2xl md:text-[56px] md:leading-[78px] text-dark-green'>
              Com o <strong>Bar da Begin</strong>, você não vai mais precisar:
            </h2>
            <ol className='flex flex-col gap-4 md:gap-10 list-decimal ml-8 font-red-hat-display text-base md:text-[32px] md:leading-[44px] text-dark-green mt-4'>
              {listTexts.map((item, index) => (
                <li key={`${index}-${"text"}`}>{item.text}</li>
              ))}
            </ol>
          </div>
        </div>
        <div className='flex w-full justify-center'>
          <ul className='z-50 gap-6 xl:gap-10 flex flex-col xl:flex-row justify-between w-full h-full max-w-[1170px] mt-16 text-dark-green text-base md:text-2xl font-bold font-red-hat-display text-center'>
            <li className='relative min-h-full flex justify-center items-center px-6 py-16 rounded-[28px] md:rounded-[56px] min-w-60 xl:max-w-80 bg-medium-green'>
              <Image
                className='absolute -top-9 -right-2 z-40'
                src='/img/cardsList/lights.svg'
                alt='Ícone de luzes'
                width={64}
                height={84}
              />
              <p>
                Deixe os drinks com a gente e tenha uma preocupação a menos!
              </p>
            </li>
            <li className='relative min-h-full flex justify-center items-center px-6 py-16 rounded-[28px] md:rounded-[56px] min-w-60 xl:max-w-80 bg-medium-green'>
              <Image
                className='absolute max-w-20 -bottom-4 xl:max-w-full -left-4 xl:-bottom-14 xl:-right-16 z-40'
                src='/img/hero/red_light_drink.svg'
                alt='Ícone de um drink de frutas vermelhas e limão'
                width={137}
                height={175}
              />
              <p>Bebida boa garantida para todos os gostos!</p>
            </li>
            <li className='relative min-h-full flex justify-center items-center px-6 py-16 rounded-[28px] md:rounded-[56px] min-w-60 xl:max-w-80 bg-medium-green'>
              <Image
                className='max-w-28 xl:max-w-full -bottom-16 absolute xl:-top-[216px] xl:-right-6 z-40'
                src='/img/cardsList/capivara.png'
                alt='Ícone de um animal'
                width={200}
                height={266}
              />
              <p>
                Conte com a gente pra aniversários, churrascos, festas da firma,
                chás...
              </p>
            </li>
          </ul>
        </div>
      </PageContent>
    </section>
  );
}
