import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import type { Control, UseFormRegister } from "react-hook-form"

interface GaussLinearFormProps {
    matrixOrder: number
    setMatrixOrder: (order: number) => void
    control: Control<any>
    register: UseFormRegister<any>
}

export function GaussLinear({
    matrixOrder,
    setMatrixOrder,
    control,
    register,
}: GaussLinearFormProps) {
    return (
        <>
            <div className="flex items-center gap-4">
                <FormField
                    control={control}
                    name="matrixOrder"
                    defaultValue=""
                    rules={{ required: "A ordem da matriz é obrigatória.", min: 2, max: 20 }}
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
                                        if (!isNaN(value) && value >= 2 && value <= 20) {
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
                    <p className="font-semibold mb-4 text-zinc-600">
                        Preencha a matriz [A|b]
                    </p>
                    <div
                        className="grid gap-2"
                        style={{
                            gridTemplateColumns: `repeat(${matrixOrder + 1}, 1fr)`,
                        }}
                    >
                        {Array.from({ length: matrixOrder }).map((_, i) => (
                            <>
                                {Array.from({ length: matrixOrder }).map((_, j) => (
                                    <Input
                                        key={`${i}-${j}`}
                                        type="number"
                                        step="any"
                                        placeholder={`a${i + 1}${j + 1}`}
                                        className="w-full text-center"
                                        {...register(`matrix_input.${i}.${j}`, {
                                            valueAsNumber: true,
                                            required: true,
                                        })}
                                    />
                                ))}
                                <Input
                                    key={`b${i}`}
                                    type="number"
                                    step="any"
                                    placeholder={`b${i + 1}`}
                                    className="w-full text-center font-bold bg-blue-50"
                                    {...register(`matrix_input.${i}.${matrixOrder}`, {
                                        valueAsNumber: true,
                                        required: true,
                                    })}
                                />
                            </>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}