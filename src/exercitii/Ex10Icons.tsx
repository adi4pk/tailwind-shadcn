import { Store, Search, ShoppingCart, Plus, Heart } from "lucide-react";
import { CardHeader } from "../../src/components/ui/card";    //or from @/components/ui/card
import { Button } from "@/components/ui/button";

export default function Ex10Icons() {
  return (
    <>

      <CardHeader className="flex-col border-2 rounded-md">
        <div className="flex border-1 mb-5 pb-3">
          <Button variant="ghost" size="icon-lg" className="flex w-[85%] rounded-md px-2 py-1 items-center">
            <Store className="text-purple-900"/>
            <p className="font-bold text-brand px-2">MY SHOP</p>
            <Search aria-label="Caută" className="ml-auto h-4"/>    {/*aria-label oferă un nume accesibil butonului, astfel încât un screen reader să poată anunța ce face.*/}
          </Button>
          <Button variant="outline" size="icon-lg" className="flex border-2 w-[15%]  rounded-md px-2 py-1 justify-center items-center"> 
            <ShoppingCart/>
            <p>Cos</p>
          </Button>


        </div>

        <div className="flex">
          <Button size="lg" className="flex bg-brand/90 rounded-md items-center px-3 text-white">
            <Plus />
            <p>Adauga in cos</p>
          </Button>
          <Button variant="outline" size="lg" className="flex p-1 border-2 ml-4 items-center px-3 rounded-md">
            <Heart/>
            <p>Favorite</p>
          </Button>
        </div>
      </CardHeader>
    </>
  );
}
