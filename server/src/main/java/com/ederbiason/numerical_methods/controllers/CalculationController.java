package com.ederbiason.numerical_methods.controllers;

import com.ederbiason.numerical_methods.models.BisectionRequest;
import com.ederbiason.numerical_methods.models.BisectionResponse;
import com.ederbiason.numerical_methods.models.GaussRequest;
import com.ederbiason.numerical_methods.models.GaussResponse;
import com.ederbiason.numerical_methods.services.BisectionService;
import com.ederbiason.numerical_methods.services.GaussService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/calculate")
@CrossOrigin(origins = "http://localhost:5173")
public class CalculationController {
    private final BisectionService bisectionService;
    private final GaussService gaussService;

    @Autowired
    public CalculationController(BisectionService bisectionService, GaussService gaussService) {
        this.bisectionService = bisectionService;
        this.gaussService = gaussService;
    }

    @PostMapping("/bisection")
    public ResponseEntity<BisectionResponse> calculate(@Valid @RequestBody BisectionRequest request) {
        BisectionResponse response = bisectionService.findAllRoots(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/gauss")
    public ResponseEntity<GaussResponse> calculate(@Valid @RequestBody GaussRequest request) {
        GaussResponse response = gaussService.solve(request);
        return ResponseEntity.ok(response);
    }
}
