package com.ederbiason.numerical_methods.services;

import com.ederbiason.numerical_methods.models.BisectionRequest;
import com.ederbiason.numerical_methods.models.BisectionResponse;
import com.ederbiason.numerical_methods.models.RootResult;
import net.objecthunter.exp4j.Expression;
import net.objecthunter.exp4j.ExpressionBuilder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BisectionService {
    public BisectionResponse findAllRoots(BisectionRequest request) {
        List<RootResult> foundRoots = new ArrayList<>();
        double zeroTolerance = 1e-10;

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
                if (Math.abs(fA) < zeroTolerance) {
                    if (foundRoots.isEmpty() || Math.abs(foundRoots.get(foundRoots.size() - 1).getRoot() - currentA) > precision) {
                        RootResult exactRoot = new RootResult(currentA, currentA, currentB, 0, 0.0);
                        foundRoots.add(exactRoot);
                    }
                }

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

        return new BisectionResponse(foundRoots, request.getMethod().toString(), message);
    }

    private RootResult performBisectionOnInterval(Expression expression, double a, double b, double precision) {
        double originalIntervalStart = a;
        double originalIntervalEnd = b;

        double fA = expression.setVariable("x", a).evaluate();
        double fB = expression.setVariable("x", b).evaluate();

        if (Math.abs(fA) <= precision) {
            return new RootResult(a, originalIntervalStart, originalIntervalEnd, 0, Math.abs(fA));
        }
        if (Math.abs(fB) <= precision) {
            return new RootResult(b, originalIntervalStart, originalIntervalEnd, 0, Math.abs(fB));
        }

        int iterations = 0;
        double mid = 0;
        double fM;

        while ((b - a) > precision) {
            mid = (a + b) / 2.0;
            fM = expression.setVariable("x", mid).evaluate();

            if (Math.abs(fM) <= precision) {
                iterations++;
                double erro = Math.min((b - a), Math.abs(fM));
                return new RootResult(mid, originalIntervalStart, originalIntervalEnd, iterations, erro);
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

        return new RootResult(mid, originalIntervalStart, originalIntervalEnd, iterations, erroFinal);
    }
}
