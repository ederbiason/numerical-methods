package com.ederbiason.numerical_methods.services;

import org.springframework.stereotype.Service;

@Service
public class GaussService {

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
