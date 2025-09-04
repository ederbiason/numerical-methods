package com.ederbiason.numerical_methods.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GaussResponse {
    private List<Double> solution;
    private double[][] finalMatrix;
    private double[][] L;
    private double[][] U;
    private double[][] P;
    private List<double[][]> steps;
}
