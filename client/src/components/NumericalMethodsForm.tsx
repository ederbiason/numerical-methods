// src/components/NumericalMethodsForm.tsx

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
import { BisectionForm } from "./BisectionForm"
import { GaussLinear } from "./GaussLinearForm"
import { useState } from "react"
import { calculateBisection, calculateGauss } from "@/services/api"
import type { CalculationResponse } from "@/@types"
import { ResultsDisplay } from "./ResultsDisplay"

export function NumericalMethodsForm() {
    const [matrixOrder, setMatrixOrder] = useState<number>(0)
    const [results, setResults] = useState<CalculationResponse | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const form = useForm()

    async function onSubmit(values: any) {
        setIsLoading(true)
        setError(null)
        setResults(null)

        try {
            let response: CalculationResponse
            if (values.method === "BISECTION") {
                response = await calculateBisection(values)
            } else if (values.method === "GAUSS") {
                const matrixPayload = {
                    matrix: values.matrix_input
                }
                response = await calculateGauss(matrixPayload)
            } else {
                throw new Error("Método numérico não selecionado ou inválido.")
            }
            setResults(response)
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro desconhecido.")
        } finally {
            setIsLoading(false)
        }
    }

    const renderMethodFields = () => {
        const selectedMethod = form.watch("method")

        if (selectedMethod === "BISECTION") {
            return <BisectionForm control={form.control} />
        }

        if (selectedMethod === "GAUSS") {
            return (
                <GaussLinear
                    matrixOrder={matrixOrder}
                    setMatrixOrder={setMatrixOrder}
                    control={form.control}
                    register={form.register} 
                />
            )
        }

        return null
    }

    return (
        <div className="w-11/12 md:w-3/4 lg:w-1/2 bg-white p-12 rounded-lg shadow-lg">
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
                        rules={{ required: "Por favor, selecione um método."}}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Método Numérico</FormLabel>
                                <Select
                                    onValueChange={(value) => {
                                        field.onChange(value)
                                        form.reset()
                                        form.setValue("method", value)
                                        setMatrixOrder(0)
                                        setResults(null)
                                        setError(null)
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
                                        <SelectItem value="GAUSS">Eliminação de Gauss</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {renderMethodFields()}

                    <Button type="submit" disabled={isLoading} className="w-full">
                        {isLoading ? "Calculando..." : "Calcular"}
                    </Button>
                </form>
            </Form>
            
            <ResultsDisplay isLoading={isLoading} error={error} results={results} />
        </div>
    )
}