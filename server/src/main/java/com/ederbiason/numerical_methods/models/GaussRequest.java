package com.ederbiason.numerical_methods.models;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class GaussRequest implements CalculationRequestInterface {
    @NotNull(message = "A matriz não pode ser nula.")
    private double[][] matrix;

    @Override
    public MethodType getMethodType() {
        return MethodType.GAUSS;
    }
}
