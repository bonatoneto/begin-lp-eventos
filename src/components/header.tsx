'use client'

import Image from "next/image";
import { LinkButton } from "./linkButton";
import { PageContent } from "./pageContent";
import { useState } from "react";
import { useUserDevice } from "hooks/useUserDevice";
import { HeaderMobileMenu } from "./headerMobileMenu";
import Link from "next/link";

export function Header() {
  const [openHeaderMenu, setOpenHeaderMenu] = useState(false)
  const { isMobile } = useUserDevice()

  function handleToggleHeaderMenu() {
    setOpenHeaderMenu(!openHeaderMenu)
  }

  return (
    <header className='fixed w-full py-4 md:py-7 top-0 bg-background z-[9999]'>
      <PageContent>
        <div className='flex items-center justify-between'>
          <Link href="#hero">
            <Image
              src='/img/logo-begin-violet.svg'
              alt='Logo da Begin'
              height={40}
              width={64}
            />
          </Link>
          <ul className='hidden md:flex items-center gap-8 text-primary-violet text-base font-red-hat-display uppercase'>
            <li>
              <Link href='#hero'>ínicio</Link>
            </li>
            <li>
              <Link href='#benefits'>benefícios</Link>
            </li>
            <li>
              <Link href='#includes'>o que está incluso?</Link>
            </li>
            <li>
              <Link href='#catalog'>carta para drinks</Link>
            </li>
          </ul>
          <Image
            className="block md:hidden"
            src='/img/icons/menu-hamburguer.svg'
            alt='Ícone de menu'
            width={24}
            height={24}
            onClick={handleToggleHeaderMenu}
          />
          <div className="hidden xl:block">
            <LinkButton href='#form'>Reservar Agora</LinkButton>
          </div>
        </div>
        {(isMobile && openHeaderMenu) && (
          <HeaderMobileMenu onLinkClick={handleToggleHeaderMenu} />
        )}
      </PageContent>
    </header>
  );
}
