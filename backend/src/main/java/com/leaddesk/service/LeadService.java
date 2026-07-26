package com.leaddesk.service;

import com.leaddesk.dto.*;
import com.leaddesk.entity.Lead;
import com.leaddesk.entity.LeadStatus;
import com.leaddesk.exception.ResourceNotFoundException;
import com.leaddesk.mapper.LeadMapper;
import com.leaddesk.repository.LeadRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import java.io.StringWriter;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class LeadService {

    private final LeadRepository leadRepository;
    private final LeadMapper leadMapper;
    private final MongoTemplate mongoTemplate;

    public LeadResponse createLead(LeadCreateRequest request) {
        log.info("Creating new lead for email: {}", request.getEmail());
        Lead lead = leadMapper.toEntity(request);
        Lead savedLead = leadRepository.save(lead);
        return leadMapper.toResponse(savedLead);
    }

    public PagedResponse<LeadResponse> getAllLeads(String search,
                                                   LeadStatus status,
                                                   int page,
                                                   int size,
                                                   String sortBy,
                                                   String sortDir) {
        log.debug("Fetching leads with search: {}, status: {}, page: {}, size: {}", search, status, page, size);

        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ?
                Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Query query = buildSearchQuery(search, status);
        long total = mongoTemplate.count(query, Lead.class);

        query.with(pageable);
        List<Lead> leads = mongoTemplate.find(query, Lead.class);

        List<LeadResponse> content = leads.stream()
                .map(leadMapper::toResponse)
                .collect(Collectors.toList());

        Page<LeadResponse> leadPage = new PageImpl<>(content, pageable, total);

        return PagedResponse.<LeadResponse>builder()
                .content(content)
                .page(leadPage.getNumber())
                .size(leadPage.getSize())
                .totalElements(leadPage.getTotalElements())
                .totalPages(leadPage.getTotalPages())
                .last(leadPage.isLast())
                .build();
    }

    public LeadResponse updateLeadStatus(String id, LeadStatus status) {
        log.info("Updating status for lead ID {} to {}", id, status);
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lead", "id", id));

        lead.setStatus(status);
        Lead updatedLead = leadRepository.save(lead);
        return leadMapper.toResponse(updatedLead);
    }

    public void deleteLead(String id) {
        log.info("Deleting lead ID: {}", id);
        if (!leadRepository.existsById(id)) {
            throw new ResourceNotFoundException("Lead", "id", id);
        }
        leadRepository.deleteById(id);
    }

    public DashboardStatsResponse getDashboardStats() {
        long totalLeads = leadRepository.count();
        long newLeads = leadRepository.countByStatus(LeadStatus.NEW);
        long contactedLeads = leadRepository.countByStatus(LeadStatus.CONTACTED);
        long closedLeads = leadRepository.countByStatus(LeadStatus.CLOSED);

        return DashboardStatsResponse.builder()
                .totalLeads(totalLeads)
                .newLeads(newLeads)
                .contactedLeads(contactedLeads)
                .closedLeads(closedLeads)
                .build();
    }

    public String exportLeadsToCsv(String search, LeadStatus status) {
        Query query = buildSearchQuery(search, status);
        List<Lead> leads = mongoTemplate.find(query, Lead.class);

        StringWriter writer = new StringWriter();
        writer.append("ID,Name,Email,Budget,Message,Status,Created At\n");

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

        for (Lead lead : leads) {
            String safeName = escapeCsv(lead.getName());
            String safeEmail = escapeCsv(lead.getEmail());
            String safeBudget = escapeCsv(lead.getBudget());
            String safeMessage = escapeCsv(lead.getMessage());
            String createdAtStr = lead.getCreatedAt() != null ? lead.getCreatedAt().format(formatter) : "";

            writer.append(String.format("%s,%s,%s,%s,%s,%s,%s\n",
                    lead.getId(),
                    safeName,
                    safeEmail,
                    safeBudget,
                    safeMessage,
                    lead.getStatus(),
                    createdAtStr
            ));
        }

        return writer.toString();
    }

    private Query buildSearchQuery(String search, LeadStatus status) {
        Query query = new Query();
        if (status != null) {
            query.addCriteria(Criteria.where("status").is(status));
        }
        if (search != null && !search.trim().isEmpty()) {
            String regex = Pattern.quote(search.trim());
            query.addCriteria(new Criteria().orOperator(
                    Criteria.where("name").regex(regex, "i"),
                    Criteria.where("email").regex(regex, "i"),
                    Criteria.where("message").regex(regex, "i")
            ));
        }
        return query;
    }

    private String escapeCsv(String value) {
        if (value == null) return "\"\"";
        String escaped = value.replace("\"", "\"\"");
        return "\"" + escaped + "\"";
    }
}
