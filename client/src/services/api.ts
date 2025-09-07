// src/services/api.ts

import type { BisectionResponse, GaussResponse } from "@/@types"

const API_BASE_URL = "http://localhost:8080/api/calculate"

export const calculateBisection = async (data: any): Promise<BisectionResponse> => {
    const response = await fetch(`${API_BASE_URL}/bisection`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            expression: data.expression,
            a: Number(data.a),
            b: Number(data.b),
            precision: Number(data.precision),
            method: "BISECTION",
        }),
    })

    if (!response.ok) {
        throw new Error("Erro ao calcular. Verifique os parâmetros e tente novamente.")
    }

    return response.json()
}

export const calculateGauss = async (data: any): Promise<GaussResponse> => {
    const response = await fetch(`${API_BASE_URL}/gauss`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            matrix: data.matrix,
        }),
    })

    if (!response.ok) {
        throw new Error("Erro ao calcular. Verifique a matriz e tente novamente.")
    }

    return response.json()
}