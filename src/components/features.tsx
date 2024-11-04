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
        cardTitle: "O que está incluso no pacote Open Bar?",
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
        ],
      },
    ],
  },
];

export function Features() {
  const [openCard, setOpenCard] = useState(1);

  const toggleCard = (id: number) => {
    console.log("id", id);
    console.log("estado", openCard);
    return setOpenCard(openCard === id ? 0 : id);
  };

  return (
    <section
      id='includes'
      className='relative flex items-center justify-center bg-wave-3 bg-cover bg-no-repeat mt-10'>
      <PageContent>
        <ul className='flex gap-4 mt-32 mb-[300px]'>
          {pageText[0].cards.map((item, index) => (
            <li
              key={`${index + 1}-${item.id}`}
              onClick={() => toggleCard(item.id)}
              onKeyDown={() => toggleCard(item.id)}>
              <div
                className={`${openCard === item.id ? "hidden" : "flex"} h-full justify-center py-20 px-6 max-h-[720px] rounded-2xl text-center vertical-text rotate-180 cursor-pointer`}
                style={{ backgroundColor: item.cardColor }}>
                <p className='font-red-hat-display text-2xl text-dark-red'>
                  {item.cardTitleResume}
                </p>
                <Image
                  className='absolute bottom-20'
                  src='/img/icons/red-close-icon.svg'
                  alt='Ícone de fechar'
                  width={32}
                  height={32}
                />
              </div>
              <div
                className={`${openCard === item.id ? "flex" : "hidden"} w-full gap-12 px-20 py-20 h-[720px] rounded-3xl`}
                style={{ backgroundColor: item.cardColor }}>
                <div className='flex flex-col justify-between min-h-full'>
                  <h2
                    className='font-red-hat-display text-5xl font-semibold text-dark-red'
                    dangerouslySetInnerHTML={{
                      __html: item.cardTitle || "",
                    }}
                  />
                  <ul className='flex flex-col gap-4 list-disc list ml-6 text-medium-red text-xl font-bold font-red-hat-display'>
                    {item.listTexts.map((item, index) => (
                      <li key={`${index}-${"text"}`}>{item.text}</li>
                    ))}
                  </ul>
                  <div className='flex'>
                    <LinkButton href='#'>Reservar agora</LinkButton>
                  </div>
                </div>
                <div className='flex justify-center items-center w-full max-w-[440px] h-full rounded-[40px] bg-dark-red'>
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
