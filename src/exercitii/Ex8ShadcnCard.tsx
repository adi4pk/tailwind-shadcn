import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card"
import { products } from "../date";
import type { Product } from "../date";
import { Button } from "@/components/ui/button";

type ProductCardProps = {
  product: Product;
};


export  function Ex8ShadcnCard({ product }: ProductCardProps) {
  
  const inStock = product.stock > 0;
  
  return (
    <>
      <Card className="w-[80%] max-w-[450px] min-[990px]:w-[340px]">
        <CardContent>
        <img src={product.image} alt={product.name} className="p-8 min-h-[250px] min-w-[250px] w-full max-w-[350px] mx-auto" />
      <p className="">{product.category}</p>
      <CardTitle className="font-bold">{product.name}</CardTitle>
      {/* <p className="mb-[25px]">{product.description}</p> */}
      <CardDescription>{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="mt-auto">
      {/* <div className="flex items-center justify-between mt-auto"> */}
        <span className="font-bold">{product.price} lei</span>
        <Button variant= {inStock ? "outline" : "destructive"} className="ml-auto" >
          {inStock ? "Adaugă în coș" : "Stoc epuizat"}
        </Button>
        {/* <button disabled={!inStock} className="ml-auto bg-brand text-white p-2 rounded-md">
          {inStock ? "Adaugă în coș" : "Stoc epuizat"}
        </button> */}
      {/* </div> */}
      </CardFooter>
      
      </Card>


    </>
  );
}

export default function Ex6ProductPage() {
  return (
    
  
      <div className="py-4 flex flex-col items-center min-[990px]:flex-row min-[990px]:justify-evenly md:flex-wrap gap-4 bg-red-200">
        {products.map((product) => (
          <Ex8ShadcnCard key={product.id} product={product} />
        ))}
   
    </div>
  );
}
