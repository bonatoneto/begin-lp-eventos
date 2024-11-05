import type { MenuDrinks } from "mock/menu";

type DrinkListProps = {
  drinkList: MenuDrinks[];
};

export function DrinksList({ drinkList }: DrinkListProps) {
  return (
    <div className='grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 md:my-6'>
      {drinkList.map((item, index) => (
        <div
          className={`flex flex-col gap-3 md:gap-6 font-red-hat-display text-dark-red border-b-2 border-bg-[#FDF2F7] py-4 md:py-8 ${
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
  );
}
