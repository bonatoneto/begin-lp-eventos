import Image from "next/image";

export const Item = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex justify-between md:justify-normal w-full items-center gap-2 text-base">
      {children}
      <Image
        src='/img/icons/pencil.svg'
        alt='ícone de lapís'
        width={28}
        height={28}
      />
    </div>
  );
};
