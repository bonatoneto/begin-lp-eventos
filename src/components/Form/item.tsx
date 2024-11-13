import Image from "next/image";

export const Item = ({
  children,
  onClick,
}: { children: React.ReactNode; onClick: () => void }) => {
  return (
    <div className='flex justify-between md:justify-normal w-full items-center gap-2 text-base'>
      {children}
      <Image
        className='cursor-pointer'
        src='/img/icons/pencil.svg'
        alt='ícone de lapís'
        width={28}
        height={28}
        onClick={onClick}
      />
    </div>
  );
};
