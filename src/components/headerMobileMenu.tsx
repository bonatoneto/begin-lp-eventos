import Link from "next/link";
import { LinkButton } from "./linkButton";

export function HeaderMobileMenu() {
  return (
    <div>
      <ul className='flex flex-col h-screen items-center gap-6 py-16 text-primary-violet font-base font-red-hat-display uppercase'>
        <li>
          <LinkButton href="#form">Reservar agora</LinkButton>
        </li>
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
    </div>
  );
}
