package com.ederbiason.numerical_methods.services;

import com.ederbiason.numerical_methods.models.GaussRequest;
import com.ederbiason.numerical_methods.models.GaussResponse;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service
public class GaussService {

    public GaussResponse solve(GaussRequest request) {
        double[][] matrix = request.getMatrix();
        int n = matrix.length;

        double[][] P = identityMatrix(n);
        double[][] L = identityMatrix(n);
        double[][] U_augmented = copyMatrix(matrix);

        List<double[][]> steps = new ArrayList<>();
        steps.add(copyMatrix(U_augmented)); 

        for (int k = 0; k < n - 1; k++) {
            if (Math.abs(U_augmented[k][k]) < 1e-10) {
                int pivotRow = -1;
                for (int i = k + 1; i < n; i++) {
                    if (Math.abs(U_augmented[i][k]) > 1e-10) {
                        pivotRow = i;
                        break;
                    }
                }

                if (pivotRow != -1) {
                    swapRows(U_augmented, k, pivotRow);
                    swapRows(P, k, pivotRow);

                    double[] tempL = new double[k];
                    for (int j = 0; j < k; j++) {
                        tempL[j] = L[k][j];
                        L[k][j] = L[pivotRow][j];
                        L[pivotRow][j] = tempL[j];
                    }
                    steps.add(copyMatrix(U_augmented));
                } else {
                    continue;
                }
            }

            for (int i = k + 1; i < n; i++) {
                if (Math.abs(U_augmented[k][k]) < 1e-10) continue;

                double factor = U_augmented[i][k] / U_augmented[k][k];
                L[i][k] = factor;

                for (int j = k; j < n + 1; j++) {
                    U_augmented[i][j] -= factor * U_augmented[k][j];
                }
            }

            steps.add(copyMatrix(U_augmented));
        }

        double[] solutionArray = backSubstitution(U_augmented);
        List<Double> solution = new ArrayList<>();
        int decimalPlaces = 8;
        double roundFactor = Math.pow(10, decimalPlaces);
        for (double v : solutionArray) {
            solution.add(Math.round(v * roundFactor) / roundFactor);
        }

        double[][] uMatrix = new double[n][n];
        for (int i = 0; i < n; i++) {
            System.arraycopy(U_augmented[i], 0, uMatrix[i], 0, n);
        }

        double[][] lMatrixForResponse;
        if (!isIdentity(P)) {
            lMatrixForResponse = matrixMultiply(P, L);
        } else {
            lMatrixForResponse = L;
        }

        cleanNegativeZeros(U_augmented);
        cleanNegativeZeros(lMatrixForResponse);
        cleanNegativeZeros(uMatrix);

        return new GaussResponse(solution, U_augmented, lMatrixForResponse, uMatrix, P, steps);
    }

    private double[] backSubstitution(double[][] mat) {
        int n = mat.length;
        double[] x = new double[n];
        for (int i = n - 1; i >= 0; i--) {
            double sum = 0.0;
            for (int j = i + 1; j < n; j++) {
                sum += mat[i][j] * x[j];
            }
            if (Math.abs(mat[i][i]) < 1e-10) {
                x[i] = Double.NaN;
            } else {
                x[i] = (mat[i][n] - sum) / mat[i][i];
            }
        }
        return x;
    }

    private double[][] identityMatrix(int n) {
        double[][] I = new double[n][n];
        for (int i = 0; i < n; i++) {
            I[i][i] = 1.0;
        }
        return I;
    }

    private double[][] copyMatrix(double[][] mat) {
        return Arrays.stream(mat).map(double[]::clone).toArray(double[][]::new);
    }

    private void swapRows(double[][] matrix, int row1, int row2) {
        if (row1 == row2) return;
        double[] temp = matrix[row1];
        matrix[row1] = matrix[row2];
        matrix[row2] = temp;
    }

    private void cleanNegativeZeros(double[][] matrix) {
        for (int i = 0; i < matrix.length; i++) {
            for (int j = 0; j < matrix[i].length; j++) {
                if (matrix[i][j] == 0.0) {
                    matrix[i][j] = 0.0;
                }
            }
        }
    }

    /**
     * NOVO: Verifica se uma matriz é a matriz identidade.
     */
    private boolean isIdentity(double[][] matrix) {
        for (int i = 0; i < matrix.length; i++) {
            for (int j = 0; j < matrix[i].length; j++) {
                if ((i == j && matrix[i][j] != 1.0) || (i != j && matrix[i][j] != 0.0)) {
                    return false;
                }
            }
        }
        return true;
    }

    /**
     * NOVO: Multiplica duas matrizes (A * B).
     */
    private double[][] matrixMultiply(double[][] A, double[][] B) {
        int rowsA = A.length;
        int colsA = A[0].length;
        int colsB = B[0].length;
        double[][] C = new double[rowsA][colsB];
        for (int i = 0; i < rowsA; i++) {
            for (int j = 0; j < colsB; j++) {
                for (int k = 0; k < colsA; k++) {
                    C[i][j] += A[i][k] * B[k][j];
                }
            }
        }
        return C;
    }
}