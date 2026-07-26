package com.leaddesk;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.mongodb.config.EnableMongoAuditing;

@SpringBootApplication
@EnableMongoAuditing
public class LeadDeskApplication {

    public static void main(String[] args) {
        SpringApplication.run(LeadDeskApplication.class, args);
    }
}
