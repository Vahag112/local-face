import Articles from "../components/home/articles/Articles";
import Collections from "../components/home/collections/Collections";
import Perfume from "../components/home/perfume/Perfume";
import Product from "../components/home/product/Product";
import Shopnow from "../components/home/shopnow/Shopnow";
import Values from "../components/home/values/Values";
import Welcome from "../components/home/welcome/Welcome";

export default function HomePage() {
  return (
    <>
        <Shopnow/>
        <Welcome />
        <Values />
        <Product />
        <Collections/>
        <Perfume/>
        <Articles/> 
    </>
  )
}
