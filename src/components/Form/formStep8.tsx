import { PageContent } from "components/pageContent";
import Image from "next/image";

export const FormStep8 = () => {
  return (
    <PageContent>
      <div className='flex flex-col items-center justify-center gap-10 h-screen'>
        <Image
          src='/img/icons/check.svg'
          alt='Ícone de confirmação'
          width={212}
          height={212}
        />
        <h3 className='text-2xl md:text-5xl font-bold text-center'>
          Seu pedido foi feito!
        </h3>
        <p className='text-2xl font-light'>
          Vamos falar com você para alinhar possíveis dúvidas e formas de
          pagamento
        </p>
      </div>
    </PageContent>
  );
};
