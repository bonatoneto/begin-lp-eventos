import Image from "next/image";
import Link from "next/link";

type CTAButtonProps = {
  children: React.ReactNode;
  href: string;
};

export function CTAButton({ children, href }: CTAButtonProps) {
  return (
    <Link
      href={href}
      className='flex items-center gap-4 bg-primary-violet pl-6 pr-2 py-2 rounded-full font-bold text-red-light text-base uppercase font-red-hat-display'>
      {children}
      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-red-light">
        <Image
          src='/img/icons/arrow-narrow-right.svg'
          alt='Ícone de seta CTA'
          width={20}
          height={20}
        />
      </div>
    </Link>
  );
}
