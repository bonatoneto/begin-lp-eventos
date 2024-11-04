import { CardsList } from "components/cardsList";
import { DrinksMenu } from "components/drinksMenu";
import { Features } from "components/features";
import { Form } from "components/form";
import { Hero } from "components/hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <CardsList />
      <Features />
      <DrinksMenu />
      <Form />
    </main>
  )
}
