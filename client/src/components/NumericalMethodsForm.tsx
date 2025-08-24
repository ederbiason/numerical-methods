import { useForm } from "react-hook-form"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Target } from "lucide-react"
import { BisectionForm } from "@/components/BisectionForm"
import { GaussLinear } from "./GaussLinearForm"
import { useState } from "react"

export function NumericalMethodsForm() {
    const [matrixOrder, setMatrixOrder] = useState<number>(0)
    const form = useForm()

    function onSubmit(values: any) {
        console.log("Form values:", values)
    }

    const renderMethodFields = () => {
        const selectedMethod = form.watch("method")

        if (selectedMethod === "BISECTION") {
            return (
                <BisectionForm />
            )
        }

        if (selectedMethod === "GAUSS") {
            return (
                <GaussLinear matrixOrder={matrixOrder} setMatrixOrder={setMatrixOrder} />
            )
        }

        return null
    }

    return (
        <div className="w-11/12 md:w-3/4 lg:w-1/2 bg-white p-12 rounded-lg">
            <div className="mb-8">
                <div className="flex gap-2 items-center">
                    <Target className="text-blue-500" />
                    <h1 className="text-2xl font-semibold">Parâmetros de Entrada</h1>
                </div>

                <p className="font-semibold text-zinc-500">
                    Configure os valores para o cálculo do método numérico
                </p>
            </div>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="method"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Método Numérico</FormLabel>
                                <Select
                                    onValueChange={(value) => {
                                        field.onChange(value)
                                        setMatrixOrder(0) 
                                    }}
                                    defaultValue={field.value}
                                >
                                    <FormControl className="w-full">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecione o método numérico" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="BISECTION">Bissecção</SelectItem>
                                        <SelectItem value="GAUSS">Gauss</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {renderMethodFields()}

                    <Button type="submit">Calcular</Button>
                </form>
            </Form>
        </div>
    )
}
