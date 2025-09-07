import type { CalculationResponse } from "@/@types"
import { AlertCircle, CheckCircle2 } from "lucide-react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"

interface ResultsDisplayProps {
    isLoading: boolean
    error: string | null
    results: CalculationResponse | null
}

const MatrixDisplay = ({ matrix }: { matrix: number[][] }) => {
    if (!matrix || matrix.length === 0) return null

    const rows = matrix.length
    const cols = matrix[0]?.length || 0

    const isAugmented = rows !== cols

    return (
        <div className="p-4 border rounded-lg bg-gray-50 overflow-auto">
            <div
                className="grid gap-2"
                style={{
                    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                }}
            >
                {matrix.map((row, i) =>
                    row.map((cell, j) => (
                        <Input
                            key={`${i}-${j}`}
                            readOnly
                            value={cell.toFixed(4)}
                            className={`
                                w-full text-center h-9
                                ${isAugmented && j === cols - 1 ? "font-bold bg-blue-100 text-blue-800" : "bg-gray-100"}
                            `}
                        />
                    ))
                )}
            </div>
        </div>
    )
}

export function ResultsDisplay({ isLoading, error, results }: ResultsDisplayProps) {
    if (isLoading) {
        return <div className="mt-8 text-center">Calculando...</div>
    }

    if (error) {
        return (
            <Alert variant="destructive" className="mt-8">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Erro!</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )
    }

    if (!results) {
        return null
    }

    if ("roots" in results) {
        return (
            <div className="mt-12">
                <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="text-green-500" />
                    <h2 className="text-xl font-semibold">Resultados da Bissecção</h2>
                </div>
                <p className="text-zinc-600 mb-4">{results.message}</p>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Raiz Aproximada</TableHead>
                            <TableHead>Intervalo Inicial</TableHead>
                            <TableHead>Iterações</TableHead>
                            <TableHead>Precisão Atingida</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {results.roots.map((root, index) => (
                            <TableRow key={index}>
                                <TableCell className="font-medium">{root.root.toFixed(8)}</TableCell>
                                <TableCell>{`[${root.intervalStart}, ${root.intervalEnd}]`}</TableCell>
                                <TableCell>{root.iterations}</TableCell>
                                <TableCell>{root.achievedPrecision.toExponential(4)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        )
    }

    if ("solution" in results) {
        return (
            <div className="mt-12">
                <div className="flex items-center gap-2 mb-4">
                    <CheckCircle2 className="text-green-500" />
                    <h2 className="text-xl font-semibold">Resultados de Gauss</h2>
                </div>

                <div className="space-y-6">
                    <div>
                        <h3 className="font-semibold mb-2">Vetor Solução (X)</h3>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 p-4 border rounded-lg bg-gray-50">
                            {results.solution.map((val, i) => (
                                <div key={i} className="font-mono text-sm">
                                    <span className="font-semibold text-gray-600">X{i + 1}</span> = <span>{val.toFixed(4)}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2">Matriz Final Escalonada</h3>
                        <MatrixDisplay matrix={results.finalMatrix} />
                    </div>

                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="steps">
                            <AccordionTrigger>Ver Passo a Passo da Eliminação</AccordionTrigger>
                            <AccordionContent className="space-y-6 pt-4">
                                {results.steps.map((step, index) => (
                                    <div key={index}>
                                        <h4 className="font-semibold text-sm mb-2 text-gray-700">Passo {index + 1}</h4>
                                        <MatrixDisplay matrix={step} />
                                    </div>
                                ))}
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="lup">
                            <AccordionTrigger>Ver Matrizes de Decomposição (L, U, P)</AccordionTrigger>
                            <AccordionContent className="space-y-6 pt-4">
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 text-gray-700">Matriz L</h4>
                                    <MatrixDisplay matrix={results.l} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 text-gray-700">Matriz U</h4>
                                    <MatrixDisplay matrix={results.u} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 text-gray-700">Matriz P</h4>
                                    <MatrixDisplay matrix={results.p} />
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        )
    }

    return null
}