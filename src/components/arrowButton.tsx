import Image from "next/image";
import type { HTMLProps } from "react";

type ArrowButtonProps = {
  arrowDirection: "left" | "right";
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>
  isUpgrade?: boolean;
} & HTMLProps<HTMLButtonElement>;

export const ArrowButton = ({
  arrowDirection,
  onClick,
  isUpgrade = true,
}: ArrowButtonProps) => {
  return (
    <button
      type='submit'
      className={`border md:border-2 border-red-light py-4 px-8 bg-transparent rounded-full cursor-pointer ${
        !isUpgrade && arrowDirection === "right" ? 'opacity-30 cursor-default' : ''
      }`}
      onClick={onClick}
      disabled={isUpgrade === false}>
      <Image
        className={`${arrowDirection === "right" && "rotate-180"}`}
        src='/img/icons/arrow-solid.svg'
        alt='Ícone de seta para avançar ou retroceder passos do formulário'
        width={20}
        height={24}
      />
    </button>
  );
};
