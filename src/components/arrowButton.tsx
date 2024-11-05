import Image from "next/image";

type ArrowButtonProps = {
  arrowDirection: "left" | "right";
  onClick: () => void;
};

export const ArrowButton = ({ arrowDirection, onClick }: ArrowButtonProps) => {
  return (
    <button
      type="submit"
      className='border md:border-2 border-red-light py-4 px-8 bg-transparent rounded-full cursor-pointer'
      onClick={onClick}
    >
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
