import Image from "next/image";
import { LinkButton } from "./linkButton";
import { PageContent } from "./pageContent";

export function Header() {
  return (
    <header className='fixed w-full py-7 top-0 bg-background z-50'>
      <PageContent>
        <div className='flex justify-between'>
          <Image
            src='/img/logo_begin.svg'
            alt='Logo da Begin'
            height={40}
            width={64}
          />
          <ul className='flex items-center gap-8 text-primary-violet font-base font-red-hat-display'>
            <li className='uppercase'>
              <a href='#hero'>ínicio</a>
            </li>
            <li className='uppercase'>
              <a href='#benefits'>benefícios</a>
            </li>
            <li className='uppercase'>
              <a href='#includes'>o que está incluso?</a>
            </li>
            <li className='uppercase'>
              <a href='#catalog'>carta para drinks</a>
            </li>
          </ul>
          <LinkButton href='#'>Reservar Agora</LinkButton>
        </div>
      </PageContent>
    </header>
  );
}
