package com.ederbiason.numerical_methods.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RootResult {
    private double root;
    private double intervalStart;
    private double intervalEnd;
    private int iterations;
    private double achievedPrecision;
}