import Image from "next/image";
import { PageContent } from "./pageContent";

export default function Footer() {
  return (
    <footer className='pt-16 font-red-hat-display text-charcoal text-xs md:text-sm'>
      <PageContent>
        <div className='flex justify-between items-center py-8 border-t border-primary-violet gap-2'>
          <ul className="flex flex-col gap-2">
            <li className='font-bold'>CNPJ: 39.360.206/0002-49</li>
            <li className='font-bold'>
              Rua Alcides Munhoz 319, Mercês, Curitiba PR, 80.810-040
            </li>
            <li>
              *Para eventos com menos de 25 pessoas, será considerado o
              orçamento mínimo de R$1.622,50 (25 pessoas)
            </li>
          </ul>
          <div className='flex flex-col md-flex-row gap-3 items-center'>
            <p>
              <strong>© 2024 Begin</strong>. Todos os direitos reservados.
            </p>
            <div className="flex gap-2 md:flex-row">
              <a href='/'>
                <Image
                  src='/img/icons/email.svg'
                  alt='Facebook'
                  title='Ícone de E-mail'
                  width={24}
                  height={24}
                />
              </a>
              <a href='/'>
                <Image
                  src='/img/icons/instagram.svg'
                  alt='Instagram'
                  title='Ícone do Instagram'
                  width={24}
                  height={24}
                />
              </a>
            </div>
          </div>
        </div>
      </PageContent>
    </footer>
  );
}
