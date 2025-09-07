import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import type { Control } from "react-hook-form"

interface BisectionFormProps {
    control: Control<any>
}

export function BisectionForm({ control }: BisectionFormProps) {
    return (
        <>
            <FormField
                control={control}
                name="expression"
                defaultValue=""
                rules={{ required: "A função é obrigatória." }}
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Função (f(x))</FormLabel>
                        <FormControl>
                            <Input placeholder="ex: x^3 - 9*x + 3" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <div className="flex items-center gap-5">
                <FormField
                    control={control} 
                    name="a"
                    defaultValue=""
                    rules={{ required: "O início do intervalo é obrigatório." }}
                    render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel>Início do Intervalo (a)</FormLabel>
                            <FormControl>
                                <Input placeholder="ex: -1000" type="number" step="any" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={control} 
                    name="b"
                    defaultValue=""
                     rules={{ required: "O fim do intervalo é obrigatório." }}
                    render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel>Fim do Intervalo (b)</FormLabel>
                            <FormControl>
                                <Input placeholder="ex: 1000" type="number" step="any" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <FormField
                control={control}
                name="precision"
                defaultValue=""
                rules={{ required: "A precisão é obrigatória." }}
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Precisão</FormLabel>
                        <FormControl>
                            <Input placeholder="ex: 0.0001" type="number" step="any" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </>
    )
}