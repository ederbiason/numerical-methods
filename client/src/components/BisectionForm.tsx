import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"

export function BisectionForm() {
    const form = useForm()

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