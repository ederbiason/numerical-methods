package com.ederbiason.numerical_methods.models;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CalculationResponse {
    private List<RootResult> roots;
    private String methodUsed;
    private String message;
}