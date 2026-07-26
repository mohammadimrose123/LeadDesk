package com.leaddesk.mapper;

import com.leaddesk.dto.LeadCreateRequest;
import com.leaddesk.dto.LeadResponse;
import com.leaddesk.entity.Lead;
import com.leaddesk.entity.LeadStatus;
import org.springframework.stereotype.Component;

@Component
public class LeadMapper {

    public Lead toEntity(LeadCreateRequest request) {
        if (request == null) {
            return null;
        }
        return Lead.builder()
                .name(request.getName().trim())
                .email(request.getEmail().trim().toLowerCase())
                .budget(request.getBudget())
                .message(request.getMessage().trim())
                .status(LeadStatus.NEW)
                .build();
    }

    public LeadResponse toResponse(Lead lead) {
        if (lead == null) {
            return null;
        }
        return LeadResponse.builder()
                .id(lead.getId())
                .name(lead.getName())
                .email(lead.getEmail())
                .budget(lead.getBudget())
                .message(lead.getMessage())
                .status(lead.getStatus())
                .createdAt(lead.getCreatedAt())
                .updatedAt(lead.getUpdatedAt())
                .build();
    }
}
