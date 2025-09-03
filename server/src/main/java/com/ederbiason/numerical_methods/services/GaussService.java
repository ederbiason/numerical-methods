package com.ederbiason.numerical_methods.services;

import com.ederbiason.numerical_methods.models.GaussRequest;
import com.ederbiason.numerical_methods.models.GaussResponse;
import com.ederbiason.numerical_methods.models.RootResult;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class GaussService {
    public GaussResponse solve(GaussRequest request) {
        double[][] matrix = request.getMatrix();
        int n = matrix.length;
        int steps = 0;

        for (int k = 0; k < n - 1; k++) {
            for (int i = k + 1; i < n; i++) {
                double factor = matrix[i][k] / matrix[k][k];
                for (int j = k; j <= n; j++) {
                    matrix[i][j] -= factor * matrix[k][j];
                }
                steps++;
            }
        }

        double[] solutionArray = backSubstitution(matrix);

        List<Double> solution = new ArrayList<>();
        for (double v : solutionArray) {
            solution.add(v);
        }

        GaussResponse response = new GaussResponse();
        response.setSolution(solution);
        response.setFinalMatrix(matrix);
        response.setSteps(steps);

        return response;
    }

    private double[] backSubstitution(double[][] mat) {
        int n = mat.length;
        double[] x = new double[n];

        for (int i = n - 1; i >= 0; i--) {
            double sum = 0.0;
            for (int j = i + 1; j < n; j++) {
                sum += mat[i][j] * x[j];
            }
            x[i] = (mat[i][n] - sum) / mat[i][i];
        }

        return x;
    }
}
