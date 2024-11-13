"use client";
import type { MenuDrinks } from "mock/menu";
import { useState } from "react";
import { FormButton } from "./formButton";
import { useUserDevice } from "hooks/useUserDevice";

type DrinkListProps = {
  drinkList: MenuDrinks[];
};

export function DrinksList({ drinkList }: DrinkListProps) {
  const [showMoreItems, setShowMoreItems] = useState(false);

  const { isMobile } = useUserDevice()
  const displayedDrinks = showMoreItems || !isMobile ? drinkList : drinkList.slice(0, 6);

  return (
    <div className='flex flex-col gap-6'>
      <div className='grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 md:my-6'>
        {displayedDrinks.map((item, index) => (
          <div
            className={`flex flex-col gap-3 md:gap-6 font-red-hat-display text-dark-red border-b-2 border-bg-[#FDF2F7] p-4 md:p-8 ${
              index >= drinkList.length - 4 && "border-none"
            }`}
            key={`${index}-${item.drink}`}>
            <h3 className='font-bold text-base md:text-3xl'>{item.drink}</h3>
            <ul className='flex flex-col gap-4 text-xs md:text-xl list-disc ml-6'>
              {item.ingredients.map((ingredient, index) => (
                <li key={`${index}-${ingredient.item}`}>{ingredient.item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className='flex justify-center md:hidden'>
        <FormButton
          type="button"
          variant='redLight'
          onClick={() => setShowMoreItems(!showMoreItems)}>
          {showMoreItems ? "Ver menos" : "Ver mais"}
        </FormButton>
      </div>
    </div>
  );
}
