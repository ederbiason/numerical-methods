import { Calculator } from "lucide-react";
import { NumericalMethodsForm } from "./components/NumericalMethodsForm";

export function App() {

  return (
    <div className="p-20 py-10 flex items-center flex-col">
      <div className="flex items-center gap-6 w-full justify-center flex-col mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-blue-400 rounded-lg p-2 w-fit">
            <Calculator className="text-white font-bold" size={32} />
          </div>
          <h1 className="text-4xl font-bold">Métodos Numéricos</h1>
        </div>
        <p className="font-semibold text-zinc-500">
          Sistema para diferente tipos de cálculo numérico 
        </p>
      </div>

      <NumericalMethodsForm />
    </div>
  )
}
