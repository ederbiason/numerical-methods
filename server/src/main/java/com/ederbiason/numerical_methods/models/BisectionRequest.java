package com.ederbiason.numerical_methods.models;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class BisectionRequest implements CalculationRequestInterface {
    @NotBlank(message = "A expressão da função não pode ser vazia.")
    private String expression;

    @NotNull(message = "O início do intervalo (a) é obrigatório.")
    private Double a;

    @NotNull(message = "O fim do intervalo (b) é obrigatório.")
    private Double b;

    @NotNull(message = "O valor da precisão é obrigatório.")
    private Double precision;

    @NotNull(message = "É necessário especificar o método de cálculo.")
    private MethodType method;

    @Override
    public MethodType getMethodType() {
        return MethodType.BISECTION;
    }
}