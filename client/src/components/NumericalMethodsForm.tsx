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
import { Input } from "@/components/ui/input"
import { Target } from "lucide-react"
import { useState } from "react"

export function NumericalMethodsForm() {
    const form = useForm()
    const [matrixOrder, setMatrixOrder] = useState<number>(0)

    function onSubmit(values: any) {
        console.log("Form values:", values)
    }

    const renderMethodFields = () => {
        const selectedMethod = form.watch("method")

        if (selectedMethod === "BISECTION") {
            return (
                <>
                    <FormField
                        control={form.control}
                        name="expression"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Função (f(x))</FormLabel>
                                <FormControl>
                                    <Input placeholder="ex: x^3 - x - 2" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="flex items-center gap-5">
                        <FormField
                            control={form.control}
                            name="intervalStart"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel>Início do Intervalo (a)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ex: 1" type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="intervalEnd"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel>Fim do Intervalo (b)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ex: 2" type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="precision"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Precisão</FormLabel>
                                <FormControl>
                                    <Input placeholder="ex: 0,0001" type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </>
            )
        }

        if (selectedMethod === "GAUSS") {
            return (
                <>
                    <div className="flex items-center gap-4">
                        <FormField
                            control={form.control}
                            name="matrixOrder"
                            render={({ field }) => (
                                <FormItem className="w-full">
                                    <FormLabel>Ordem da Matriz</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={2}
                                            max={20}
                                            placeholder="ex: 3"
                                            {...field}
                                            onChange={(e) => {
                                                field.onChange(e)
                                                const value = parseInt(e.target.value)
                                                if (!isNaN(value) && value > 0 && value <= 20) {
                                                    setMatrixOrder(value)
                                                } else {
                                                    setMatrixOrder(0)
                                                }
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    {matrixOrder > 0 && (
                        <div className="overflow-auto border rounded-lg p-4 mt-4">
                            <p className="font-semibold mb-2">
                                Preencha os coeficientes da matriz (A) e os resultados (X)
                            </p>
                            <div className="flex">
                                <div>
                                    {Array.from({ length: matrixOrder }).map((_, i) => (
                                        <div key={i} className="flex gap-2 mb-2">
                                            {Array.from({ length: matrixOrder }).map((_, j) => (
                                                <Input
                                                    key={j}
                                                    type="number"
                                                    placeholder={`a${i + 1}${j + 1}`}
                                                    className="w-20"
                                                    {...form.register(`matrix[${i}][${j}]`)}
                                                />
                                            ))}
                                            <span className="mx-2 font-bold">|</span>
                                            <Input
                                                type="number"
                                                placeholder={`b${i + 1}`}
                                                className="w-20"
                                                {...form.register(`results[${i}]`)}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </>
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
                    Configure os valores para o cálculo - Bissecção ou Gauss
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
