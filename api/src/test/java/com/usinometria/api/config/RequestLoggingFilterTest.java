package com.usinometria.api.config;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import static org.hamcrest.Matchers.matchesPattern;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;

class RequestLoggingFilterTest {

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders
                .standaloneSetup(new TestController())
                .addFilters(new RequestLoggingFilter())
                .build();
    }

    @Test
    void addsRequestIdHeaderWhenMissing() throws Exception {
        mockMvc.perform(get("/jobs"))
                .andExpect(status().isOk())
                .andExpect(header().string("X-Request-Id", matchesPattern("^[0-9a-fA-F-]{36}$")))
                .andExpect(content().string("OK"));
    }

    @Test
    void reusesRequestIdHeaderWhenProvided() throws Exception {
        mockMvc.perform(get("/jobs").header("X-Request-Id", "req-123"))
                .andExpect(status().isOk())
                .andExpect(header().string("X-Request-Id", "req-123"));
    }

    @Test
    void excludesHealthChecksFromFiltering() throws Exception {
        mockMvc.perform(get("/actuator/health"))
                .andExpect(status().isOk())
                .andExpect(header().doesNotExist("X-Request-Id"))
                .andExpect(content().string("UP"));
    }

    @RestController
    @RequestMapping
    static class TestController {

        @GetMapping("/jobs")
        public String jobs() {
            return "OK";
        }

        @GetMapping("/actuator/health")
        public String health() {
            return "UP";
        }
    }
}
