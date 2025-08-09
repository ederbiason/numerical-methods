package com.ederbiason.numerical_methods.services;

import com.ederbiason.numerical_methods.models.CalculationRequest;
import com.ederbiason.numerical_methods.models.CalculationResponse;
import org.springframework.stereotype.Service;

@Service
public class CalculationService {
    public CalculationResponse findAllRoots(CalculationRequest request) {


        return new CalculationResponse();
    }
}
