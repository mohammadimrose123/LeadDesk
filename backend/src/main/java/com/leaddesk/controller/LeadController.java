package com.leaddesk.controller;

import com.leaddesk.dto.*;
import com.leaddesk.entity.LeadStatus;
import com.leaddesk.service.LeadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
public class LeadController {

    private final LeadService leadService;

    @PostMapping
    public ResponseEntity<ApiResponse<LeadResponse>> createLead(@Valid @RequestBody LeadCreateRequest request) {
        LeadResponse createdLead = leadService.createLead(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Lead created successfully", createdLead));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<PagedResponse<LeadResponse>>> getAllLeads(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) LeadStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir) {

        PagedResponse<LeadResponse> leads = leadService.getAllLeads(search, status, page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success("Leads retrieved successfully", leads));
    }

    @GetMapping("/stats")
    public ResponseEntity<ApiResponse<DashboardStatsResponse>> getDashboardStats() {
        DashboardStatsResponse stats = leadService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success("Dashboard statistics retrieved successfully", stats));
    }

    @GetMapping("/export")
    public ResponseEntity<String> exportLeads(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) LeadStatus status) {

        String csvData = leadService.exportLeadsToCsv(search, status);
        
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=leads_export.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvData);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<LeadResponse>> updateStatus(
            @PathVariable String id,
            @Valid @RequestBody LeadStatusUpdateRequest request) {

        LeadResponse updatedLead = leadService.updateLeadStatus(id, request.getStatus());
        return ResponseEntity.ok(ApiResponse.success("Lead status updated successfully", updatedLead));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteLead(@PathVariable String id) {
        leadService.deleteLead(id);
        return ResponseEntity.ok(ApiResponse.success("Lead deleted successfully", null));
    }
}
