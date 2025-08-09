package com.ederbiason.numerical_methods.controllers;

import com.ederbiason.numerical_methods.models.CalculationRequest;
import com.ederbiason.numerical_methods.models.CalculationResponse;
import com.ederbiason.numerical_methods.services.CalculationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/calculate")
@CrossOrigin(origins = "http://localhost:5173")
public class CalculationController {
    private final CalculationService calculationService;

    public CalculationController(CalculationService calculationService) {
        this.calculationService = calculationService;
    }

    @PostMapping
    public ResponseEntity<CalculationResponse> calculate(@Valid @RequestBody CalculationRequest request) {
        CalculationResponse response = calculationService.findAllRoots(request);
        return ResponseEntity.ok(response);
    }
}
