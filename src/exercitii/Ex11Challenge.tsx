import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Store, Search, ShoppingCart, Plus, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, type Product } from "../date";
import { useState } from "react";

type ProductCardProps = {
  product: Product;
  adaugaInCos: ()=>void;
}



function ProductCard({ product, adaugaInCos}: ProductCardProps) {

  const inStock = product.stock > 0;
  const [stocProdus, setStocProdus] = useState(product.stock);


  return (
    <>
      <Card className="w-[80%] max-w-[450px] min-[990px]:w-[340px]">
        <CardHeader>
          <CardDescription>{product.category}</CardDescription>
          <CardTitle>{product.name}</CardTitle>
        </CardHeader>
          <img src={product.image} alt={product.name} className="bg-muted/50 justify-self-center p-10 mx-4 border-1 rounded-md" />

        {/* bg-muted/50 mx-4 p-4 border-1 rounded-md */}

        <CardContent >
          <CardDescription className="mb-3">{product.description}</CardDescription>
          {stocProdus ? <Button variant="outline">in stoc: {stocProdus} </Button>
            :
            <Button disabled={!stocProdus} variant="destructive">Stoc epuizat</Button>
          }
        </CardContent>

        <CardFooter className="flex">
          <span className="font-bold">{product.price}LEI</span>
          <CardAction className="ml-auto">
            <Button variant="brand"
            disabled={!stocProdus} 
            onClick={() =>{ setStocProdus(prev => prev-1);
            adaugaInCos();
            }}
            >
              <Plus></Plus>
              <span>Adauga</span>
            </Button>
          </CardAction>
        </CardFooter>


      </Card>
    </>
  );
}
export default function Ex11Challenge() {

const [inCos, setInCos] = useState(0);

// function addToBasket(produs: Product){
  
//   if(produs.stock > 0){

//   }
// }

  return (<>

    <p>Exercițiul 11: de rezolvat</p>;
    <CardHeader className="flex">

      <Button className="flex" variant="outline">
        <Store></Store>
        <h3>My shop</h3>
      </Button>
      <Button variant="outline" className="ml-auto">
        <ShoppingCart></ShoppingCart>
        <p>Cos</p>
        <Button size="xs">{inCos}</Button>
      </Button>

    </CardHeader>


{/* // card container */}
<div className="mt-4 p-5 rounded-md flex flex-col items-center min-[990px]:flex-row min-[990px]:justify-start md:flex-wrap gap-4 bg-red-200"> 
  {products.map((prod) => (
    <ProductCard key={prod.id} product={prod} adaugaInCos={() => setInCos(prev => prev+1)}/>
  ))}
</div>


  </>)
}

