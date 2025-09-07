export interface RootResult {
    root: number;
    intervalStart: number;
    intervalEnd: number;
    iterations: number;
    achievedPrecision: number;
}

export interface BisectionResponse {
    roots: RootResult[];
    methodUsed: string;
    message: string;
}

export interface GaussResponse {
    solution: number[];
    finalMatrix: number[][];
    steps: number[][][];
    l: number[][];
    u: number[][];
    p: number[][];
}

export type CalculationResponse = BisectionResponse | GaussResponse