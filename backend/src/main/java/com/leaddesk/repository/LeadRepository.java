package com.leaddesk.repository;

import com.leaddesk.entity.Lead;
import com.leaddesk.entity.LeadStatus;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LeadRepository extends MongoRepository<Lead, String> {

    long countByStatus(LeadStatus status);
}
