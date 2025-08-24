import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"

interface GaussLinearFormValues {
    matrixOrder: number
    setMatrixOrder: (order: number) => void
}

export function GaussLinear({ matrixOrder, setMatrixOrder }: GaussLinearFormValues) {
    const form = useForm()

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