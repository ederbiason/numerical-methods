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

export function NumericalMethodsForm() {
    const form = useForm()

    function onSubmit(values: any) {
        console.log(values)
    }

    return (
        <div className="w-1/2 bg-white p-12 rounded-lg">
            <div className="mb-8">
                <div className="flex gap-2 items-center">
                    <Target className="text-blue-500" />
                    <h1 className="text-2xl font-semibold">Parâmetros de Entrada</h1>
                </div>

                <p className="font-semibold text-zinc-500">
                    Configure os valores para o cálculo - Método da Bissecção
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
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl className="w-full">
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecione o método numérico que deseja calcular" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="BISECTION">Bissecção</SelectItem>
                                        <SelectItem value="NEWTON">Newton</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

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

                    <Button type="submit">Calcular raízes</Button>
                </form>
            </Form>
        </div>
    )
}