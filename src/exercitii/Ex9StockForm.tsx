import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { useState } from "react";


export default function Ex9StockForm() {

  const [emailInput, setEmailInput] = useState("");
  const [isPressed, setIsPressed] = useState<boolean>(false);

  return (
    <> <p>Exercițiul 9: de rezolvat</p>;

      <form onSubmit={(e) => {
        e.preventDefault()
        setIsPressed(true)
      }} className="text-lg border-2 border-alternative/20 rounded-md p-4 w-[50%]
      max-w-[600px]">
        <h1 className="mb-1 font-bold">MOUSE ergonomic M</h1>
        <p className="mb-4 text-gray-600 text-base">Stoc epuizat, te anuntam cand revine.</p>
        {!isPressed ? <>
          <Label htmlFor="email" className="mb-4 font-bold text-lg">E-mail</Label>
          <Input id="email" className="mb-4" value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            placeholder="nume@exemplu.com"></Input>
          <Button variant="brand" className="w-[100%]"
            type="submit"
            disabled={!emailInput.trim().includes("@")}
          >Anunta-ma</Button>
        </>
          :
          <><p className="mb-4 text-base">Te anuntam pe <span className="font-bold">{emailInput}</span></p>

          </>
        }


      </form>


    </>
  );
}
