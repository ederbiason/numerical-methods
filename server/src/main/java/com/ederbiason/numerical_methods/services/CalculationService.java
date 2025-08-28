package com.ederbiason.numerical_methods.services;

import com.ederbiason.numerical_methods.models.CalculationRequest;
import com.ederbiason.numerical_methods.models.CalculationResponse;
import com.ederbiason.numerical_methods.models.RootResult;
import net.objecthunter.exp4j.Expression;
import net.objecthunter.exp4j.ExpressionBuilder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CalculationService {
    public CalculationResponse findAllRoots(CalculationRequest request) {
        List<RootResult> foundRoots = new ArrayList<>();

        String functionExpression = request.getExpression();
        double initialA = request.getA();
        double initialB = request.getB();
        double precision = request.getPrecision();
        double stepSize = 1.0;

        Expression expression = new ExpressionBuilder(functionExpression).variable("x").build();

        for (double currentA = initialA; currentA < initialB; currentA += stepSize) {
            double currentB = currentA + stepSize;

            if (currentB > initialB) {
                currentB = initialB;
            }

            try {
                double fA = expression.setVariable("x", currentA).evaluate();
                double fB = expression.setVariable("x", currentB).evaluate();

                if (fA * fB < 0) {
                    RootResult result = performBisectionOnInterval(expression, currentA, currentB, precision);
                    foundRoots.add(result);
                }

            } catch (Exception e) {
                System.err.println("Erro ao avaliar a expressão no intervalo [" + currentA + ", " + currentB + "]: " + e.getMessage());
            }
        }

        String message = "Foram encontradas " + foundRoots.size() + " raízes no intervalo [" + initialA + ", " + initialB + "].";

        return new CalculationResponse(foundRoots, request.getMethod().toString(), message);
    }

    private RootResult performBisectionOnInterval(Expression expression, double a, double b, double precision) {
        double fA = expression.setVariable("x", a).evaluate();
        double fB = expression.setVariable("x", b).evaluate();

        if (Math.abs(fA) <= precision) {
            return new RootResult(a, a, b, 0, Math.abs(fA));
        }
        if (Math.abs(fB) <= precision) {
            return new RootResult(b, a, b, 0, Math.abs(fB));
        }

        int iterations = 0;
        double mid = 0;
        double fM;

        while ((b - a) > precision) {
            mid = (a + b) / 2.0;
            fM = expression.setVariable("x", mid).evaluate();

            if (Math.abs(fM) <= precision) {
                a = b = mid;
                iterations++;
                double erro = Math.min((b - a), Math.abs(fM));
                return new RootResult(mid, a, b, iterations, erro);
            }

            if (fA * fM < 0) {
                b = mid;
                fB = fM;
            } else {
                a = mid;
                fA = fM;
            }
            iterations++;
        }

        mid = (a + b) / 2.0;
        fM  = expression.setVariable("x", mid).evaluate();
        double erroFinal = Math.min((b - a), Math.abs(fM));

        return new RootResult(mid, a, b, iterations, erroFinal);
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
