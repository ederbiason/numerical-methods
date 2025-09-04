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
        double[][] U = copyMatrix(matrix);

        List<double[][]> steps = new ArrayList<>();
        steps.add(copyMatrix(U));

        for (int k = 0; k < n - 1; k++) {
            int maxRow = k;
            double maxVal = Math.abs(U[k][k]);
            for (int i = k + 1; i < n; i++) {
                if (Math.abs(U[i][k]) > maxVal) {
                    maxVal = Math.abs(U[i][k]);
                    maxRow = i;
                }
            }

            if (maxRow != k) {
                swapRows(U, k, maxRow);
                swapRows(P, k, maxRow);

                double[] tempL = new double[k];
                for(int j = 0; j < k; j++) {
                    tempL[j] = L[k][j];
                    L[k][j] = L[maxRow][j];
                    L[maxRow][j] = tempL[j];
                }

                steps.add(copyMatrix(U));
            }

            if (Math.abs(U[k][k]) < 1e-10) {
                continue;
            }

            for (int i = k + 1; i < n; i++) {
                double factor = U[i][k] / U[k][k];
                L[i][k] = factor;

                for (int j = k; j < n + 1; j++) {
                    U[i][j] -= factor * U[k][j];
                }
                steps.add(copyMatrix(U));
            }
        }

        double[] solutionArray = backSubstitution(U);
        List<Double> solution = new ArrayList<>();

        int decimalPlaces = 4;
        double factor = Math.pow(10, decimalPlaces);

        for (double v : solutionArray) {
            double roundedValue = Math.round(v * factor) / factor;
            solution.add(roundedValue);
        }

        return new GaussResponse(solution, U, L, U, P, steps);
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
}