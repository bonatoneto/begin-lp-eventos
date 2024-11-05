"use client";
import { Fragment, useState } from "react";
import { PageContent } from "./pageContent";
import {
  drinksInBeerTap,
  drinksInCocktailShaker,
  drinkWithWhisky,
} from "mock/menu";
import { LinkButton } from "./linkButton";
import { DrinksList } from "./drinksList";

const menuOptions = [
  {
    option: "drinks em coqueteleira",
  },
  {
    option: "drinks em chopeira",
  },
  {
    option: "drinks com whisky",
  },
];

export function Catalog() {
  const [activeTab, setActiveTab] = useState(menuOptions[0].option);

  return (
    <PageContent id='catalog' htmlTag='section'>
      <div className='flex flex-col gap-5 md:gap-12 mt-8 md:-mt-20 mb-16 md:mb-32'>
        <h2 className='font-red-hat-display text-2xl md:text-[64px] font-bold text-dark-red text-center'>
          Carta de Drinks
        </h2>
        <div className='flex flex-col items-center'>
          <div className='rounded-[4rem] bg-secondary-light-green p-2 cursor-pointer flex items-center text-xs md:text-base'>
            <ul className='flex font-bold'>
              {menuOptions.map((item, index) => (
                <Fragment key={`${index}-${item.option}`}>
                  <li
                    className={`font-red-hat-display uppercase  p-2 sm:px-4 md:px-8 py-2 ${activeTab === item.option ? "text-secondary-light-green bg-dark-green rounded-[4rem]" : "text-dark-green"} text-center`}
                    onClick={() => setActiveTab(`${item.option}`)}
                    onKeyDown={() => setActiveTab(`${item.option}`)}>
                    {item.option}
                  </li>
                  <hr className='hidden md:block bg-[#C0C0C0] mx-4 w-[2px] h-6 self-center last:hidden' />
                </Fragment>
              ))}
            </ul>
          </div>
          <div
            className={`${activeTab === "drinks em coqueteleira" ? "block" : "hidden"}`}>
            <DrinksList drinkList={drinksInCocktailShaker} />
          </div>
          <div
            className={`${activeTab === "drinks em chopeira" ? "block" : "hidden"}`}>
            <DrinksList drinkList={drinksInBeerTap} />
          </div>
          <div
            className={`${activeTab === "drinks com whisky" ? "block" : "hidden"}`}>
            <DrinksList drinkList={drinkWithWhisky} />
          </div>
          <div className="hidden md:block">
            <LinkButton href='#form'>Reservar agora</LinkButton>
          </div>
        </div>
      </div>
    </PageContent>
  );
}
