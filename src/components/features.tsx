"use client";
import Image from "next/image";
import { PageContent } from "./pageContent";
import { LinkButton } from "./linkButton";
import { useState } from "react";

interface ListText {
  text: string;
}

interface Card {
  id: number;
  cardTitle: string;
  cardTitleResume: string;
  cardColor: string;
  icon: string;
  listTexts: ListText[];
}

interface PageText {
  cards: Card[];
}

const pageText: PageText[] = [
  {
    cards: [
      {
        id: 1,
        cardTitle: "O que está incluso no pacote <strong>Open Bar?</strong>",
        cardTitleResume: "Open Bar",
        cardColor: "#FFF0C8",
        icon: "/img/features/chopp.svg",
        listTexts: [
          { text: "Chopp Pilsen" },
          { text: "4 horas de serviço" },
          {
            text: "Estrutura de bar completa (bar em carrinho, adequado para área interna ou externa)",
          },
          { text: "Equipe treinada e uniformizada (camiseta preta e avental)" },
          { text: "Copos Begin de acrílico cristal" },
          { text: "Destilados e misturas dos drinks escolhidos" },
        ],
      },
      {
        id: 2,
        cardTitle: "O que está incluso no pacote Open Bar <b>Upgrade?</b>",
        cardTitleResume: "Upgrade",
        cardColor: "#E5BB44",
        icon: "/img/features/drink.svg",
        listTexts: [
          { text: "Chopp Pilsen" },
          { text: "4 horas de serviço" },
          {
            text: "Estrutura de bar completa (bar em carrinho, adequado para área interna ou externa)",
          },
          { text: "Equipe treinada e uniformizada (camiseta preta e avental)" },
          { text: "Copos Begin de acrílico cristal" },
          { text: "Destilados e misturas dos drinks escolhidos" },
        { text: "Drinks com whisky a sua escolha são 3 opções " },
        ],
      },
    ],
  },
];

export function Features() {
  const [openCard, setOpenCard] = useState(1);

  const toggleCard = (id: number) => {
    if (id === openCard) return
    return setOpenCard(openCard === id ? 0 : id);
  };

  return (
    <section
      id='includes'
      className='relative flex items-center justify-center bg-wave-3-mobile md:bg-wave-3 bg-cover bg-no-repeat py-10'>
      <PageContent>
        <ul className='flex gap-4 mt-10 md:mt-32 md:mb-[300px] md:h-[720px]'>
          {pageText[0].cards.map((item, index) => (
            <li
              key={`${index + 1}-${item.id}`}
              onClick={() => toggleCard(item.id)}
              onKeyDown={() => toggleCard(item.id)}>
              <div
                className={`${openCard === item.id ? "hidden" : "flex"} h-[484px] md:min-h-[720px] justify-center items-center px-2 py-4 md:py-20 md:px-6 rounded-lg md:rounded-2xl text-center vertical-text rotate-180 cursor-pointer`}
                style={{ backgroundColor: item.cardColor }}>
                <h3 className='font-red-hat-display text-base md:text-2xl text-dark-red'>
                  {item.cardTitleResume}
                </h3>
                <Image
                  className='absolute bottom-6 md:bottom-20 w-4 h-4 md:w-8 md:h-8'
                  src='/img/icons/red-close-icon.svg'
                  alt='Ícone de fechar'
                  width={32}
                  height={32}
                />
              </div>
              <div
                className={`${openCard === item.id ? "flex" : "hidden"} flex-col md:flex-row w-full h-[484px] md:min-h-[720px] gap-12 p-5 md:-10 xl:p-20 rounded-lg md:rounded-2xl font-red-hat-display`}
                style={{ backgroundColor: item.cardColor }}>
                <div className='flex flex-col gap-2 md:gap-4 justify-between min-h-full'>
                  <h2
                    className='min-h-20 text-xl md:text-5xl font-semibold text-dark-red'
                    dangerouslySetInnerHTML={{
                      __html: item.cardTitle || "",
                    }}
                  />
                  <ul className='flex flex-col min-h-40 md:gap-4 list-disc list ml-6 text-medium-red text-xs md:text-xl font-bold'>
                    {item.listTexts.map((item, index) => (
                      <li key={`${index}-${"text"}`}>{item.text}</li>
                    ))}
                  </ul>
                  <div className='md:hidden flex justify-center items-center w-full max-h-36 min-h-36 rounded-lg bg-dark-red p-4'>
                    <Image
                      src={item.icon}
                      alt='Imagem de um drink incluso no pacote Open Bar da Begin'
                      width={148}
                      height={96}
                    />
                  </div>
                  <div className='flex justify-center md:justify-start'>
                    <LinkButton href='#form'>Reservar agora</LinkButton>
                  </div>
                </div>
                <div className='hidden md:flex justify-center items-center w-full max-w-[440px] h-full rounded-[40px] bg-dark-red'>
                  <Image
                    src={item.icon}
                    alt='Imagem de um drink incluso no pacote Open Bar da Begin'
                    width={331}
                    height={204}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </PageContent>
    </section>
  );
}
