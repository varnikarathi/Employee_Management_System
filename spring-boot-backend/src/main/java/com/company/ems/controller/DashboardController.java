package com.company.ems.controller;

import com.company.ems.dto.ApiResponse;
import com.company.ems.service.EmployeeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
@Tag(name = "Dashboard", description = "APIs for dashboard statistics")
public class DashboardController {

    private final EmployeeService employeeService;

    @GetMapping
    @Operation(summary = "Get dashboard statistics", description = "Retrieves aggregated statistics for the dashboard")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboardStats() {
        Map<String, Object> stats = employeeService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success(stats));
    }
}
