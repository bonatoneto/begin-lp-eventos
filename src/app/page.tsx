import { CardsList } from "components/cardsList";
import { Catalog } from "components/catalog";
import { Features } from "components/features";
import { Form } from "components/form";
import { Hero } from "components/hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <CardsList />
      <Features />
      <Catalog />
      <Form />
    </main>
  )
}
