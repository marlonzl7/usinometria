package com.usinometria.api.exception;

import ch.qos.logback.classic.Level;
import ch.qos.logback.classic.Logger;
import ch.qos.logback.classic.spi.ILoggingEvent;
import ch.qos.logback.core.read.ListAppender;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.slf4j.LoggerFactory;
import org.slf4j.MDC;

import static org.assertj.core.api.Assertions.assertThat;

class GlobalExceptionHandlerLoggingTest {

    private final GlobalExceptionHandler handler = new GlobalExceptionHandler();
    private Logger logger;
    private ListAppender<ILoggingEvent> appender;

    @BeforeEach
    void setUp() {
        logger = (Logger) LoggerFactory.getLogger(GlobalExceptionHandler.class);
        appender = new ListAppender<>();
        appender.start();
        logger.addAppender(appender);
        logger.setLevel(Level.INFO);
    }

    @AfterEach
    void tearDown() {
        logger.detachAppender(appender);
        MDC.clear();
    }

    @Test
    void logsBusinessExceptionAsWarnWithRequestContext() {
        MDC.put("requestId", "req-123");
        MDC.put("method", "PATCH");
        MDC.put("path", "/jobs/25");

        handler.handleBusinessException(new ResourceNotFoundException());

        assertThat(appender.list).hasSize(1);
        ILoggingEvent event = appender.list.get(0);

        assertThat(event.getLevel()).isEqualTo(Level.WARN);
        assertThat(event.getFormattedMessage())
                .contains("event=error.business")
                .contains("requestId=req-123")
                .contains("method=PATCH")
                .contains("path=/jobs/25")
                .contains("statusCode=404")
                .contains("errorCode=RESOURCE_NOT_FOUND");
        assertThat(event.getThrowableProxy()).isNull();
    }

    @Test
    void logsUnexpectedExceptionAsErrorWithStackTrace() {
        MDC.put("requestId", "req-999");
        MDC.put("method", "GET");
        MDC.put("path", "/jobs");

        handler.handleGenericException(new RuntimeException("boom"));

        assertThat(appender.list).hasSize(1);
        ILoggingEvent event = appender.list.get(0);

        assertThat(event.getLevel()).isEqualTo(Level.ERROR);
        assertThat(event.getFormattedMessage())
                .contains("event=error.unexpected")
                .contains("requestId=req-999")
                .contains("method=GET")
                .contains("path=/jobs")
                .contains("exceptionClass=java.lang.RuntimeException")
                .contains("message=boom");
        assertThat(event.getThrowableProxy()).isNotNull();
    }
}
