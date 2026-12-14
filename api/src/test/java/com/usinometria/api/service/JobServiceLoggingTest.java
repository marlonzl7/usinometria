package com.usinometria.api.service;

import ch.qos.logback.classic.Level;
import ch.qos.logback.classic.Logger;
import ch.qos.logback.classic.spi.ILoggingEvent;
import ch.qos.logback.core.read.ListAppender;
import com.usinometria.api.dto.*;
import com.usinometria.api.enums.Status;
import com.usinometria.api.mapper.JobMapper;
import com.usinometria.api.model.Job;
import com.usinometria.api.repository.JobRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.slf4j.LoggerFactory;

import java.math.BigDecimal;
import java.time.Instant;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class JobServiceLoggingTest {

    @Mock
    private JobRepository repository;

    @Mock
    private JobMapper mapper;

    private JobService service;
    private Logger logger;
    private ListAppender<ILoggingEvent> appender;

    @BeforeEach
    void setUp() {
        service = new JobService(repository, mapper);

        logger = (Logger) LoggerFactory.getLogger(JobService.class);
        appender = new ListAppender<>();
        appender.start();
        logger.addAppender(appender);
        logger.setLevel(Level.INFO);
    }

    @AfterEach
    void tearDown() {
        logger.detachAppender(appender);
    }

    @Test
    void logsJobCreatedEvent() {
        when(repository.calculateManufacturingTimeRate()).thenReturn(new BigDecimal("96.25"));
        doAnswer(invocation -> {
            Job job = invocation.getArgument(0);
            job.setId(25L);
            return job;
        }).when(repository).save(any(Job.class));
        when(mapper.toCreateResponse(any(Job.class), any(BigDecimal.class)))
                .thenReturn(new CreateJobResponse(25L, "Eixo pinhão", new BigDecimal("1500.00"), new BigDecimal("15.58"), null,
                        Status.IN_PROGRESS, new BigDecimal("96.25000"), Instant.parse("2026-09-27T14:02:00Z"), null, null, null));

        service.create(new CreateJobRequest("Eixo pinhão", new BigDecimal("1500.00")));

        ILoggingEvent event = firstEvent();
        assertThat(event.getLevel()).isEqualTo(Level.INFO);
        assertThat(event.getFormattedMessage())
                .contains("event=job.created")
                .contains("jobId=25")
                .contains("name=Eixo pinhão")
                .contains("volume=1500.00")
                .contains("estimatedTime=15.58")
                .contains("rate=96.25000");
    }

    @Test
    void logsJobCompletedEvent() {
        Job job = job(25L, "Eixo pinhão", new BigDecimal("1500.00"), new BigDecimal("15.58"), Status.IN_PROGRESS);
        when(repository.findById(25L)).thenReturn(java.util.Optional.of(job));
        when(mapper.toSetCompleteResponse(any(Job.class), any(BigDecimal.class)))
                .thenReturn(new SetCompleteJobResponse(25L, "Eixo pinhão", new BigDecimal("1500.00"), new BigDecimal("15.58"),
                        new BigDecimal("14.70"), Status.COMPLETED, new BigDecimal("-0.88"), job.getCreatedAt(), Instant.now(), null, null));

        service.setCompleteJob(25L, new SetCompleteJobRequest(new BigDecimal("14.70")));

        ILoggingEvent event = firstEvent();
        assertThat(event.getLevel()).isEqualTo(Level.INFO);
        assertThat(event.getFormattedMessage())
                .contains("event=job.completed")
                .contains("jobId=25")
                .contains("statusBefore=IN_PROGRESS")
                .contains("statusAfter=COMPLETED")
                .contains("estimatedTime=15.58")
                .contains("actualTime=14.70")
                .contains("difference=-0.88");
    }

    @Test
    void logsJobCanceledEvent() {
        Job job = job(25L, "Eixo pinhão", new BigDecimal("1500.00"), new BigDecimal("15.58"), Status.IN_PROGRESS);
        when(repository.findById(25L)).thenReturn(java.util.Optional.of(job));
        when(mapper.toSetCancelResponse(any(Job.class)))
                .thenReturn(new SetCancelJobResponse(25L, "Eixo pinhão", new BigDecimal("1500.00"), new BigDecimal("15.58"),
                        null, Status.CANCELED, job.getCreatedAt(), null, Instant.now(), null));

        service.setCancelJob(25L);

        ILoggingEvent event = firstEvent();
        assertThat(event.getLevel()).isEqualTo(Level.INFO);
        assertThat(event.getFormattedMessage())
                .contains("event=job.canceled")
                .contains("jobId=25")
                .contains("statusBefore=IN_PROGRESS")
                .contains("statusAfter=CANCELED");
    }

    @Test
    void logsJobUpdatedEvent() {
        Job job = job(25L, "Eixo pinhão", new BigDecimal("1500.00"), new BigDecimal("15.58"), Status.COMPLETED);
        job.setActualTime(new BigDecimal("14.70"));
        when(repository.findById(25L)).thenReturn(java.util.Optional.of(job));
        when(mapper.toUpdateCompleteResponse(any(Job.class)))
                .thenReturn(new UpdateCompleteJobResponse(25L, "Eixo corrigido", new BigDecimal("1520.00"), new BigDecimal("15.58"),
                        new BigDecimal("14.50"), Status.COMPLETED, job.getCreatedAt(), Instant.now(), null, Instant.now()));

        service.updateCompleteJob(25L, new UpdateCompleteJobRequest("Eixo corrigido", new BigDecimal("1520.00"), new BigDecimal("14.50")));

        ILoggingEvent event = firstEvent();
        assertThat(event.getLevel()).isEqualTo(Level.INFO);
        assertThat(event.getFormattedMessage())
                .contains("event=job.updated")
                .contains("jobId=25")
                .contains("changedFields=[name, volume, actualTime]")
                .contains("name=Eixo corrigido")
                .contains("volume=1520.00")
                .contains("actualTime=14.50");
    }

    @Test
    void logsManufacturingRateCalculationEvent() {
        when(repository.countByStatus(Status.COMPLETED)).thenReturn(18);
        when(repository.calculateManufacturingTimeRate()).thenReturn(new BigDecimal("96.25"));
        when(mapper.toGetManufacturingTimeRateResponse(any(BigDecimal.class), any(Integer.class)))
                .thenReturn(new GetManufacturingTimeRateResponse(new BigDecimal("96.25000"), 18));

        service.getManufacturingTimeRate();

        ILoggingEvent event = firstEvent();
        assertThat(event.getLevel()).isEqualTo(Level.INFO);
        assertThat(event.getFormattedMessage())
                .contains("event=job.rate.calculated")
                .contains("rate=96.25000")
                .contains("quantity=18");
    }

    private ILoggingEvent firstEvent() {
        assertThat(appender.list).hasSize(1);
        return appender.list.get(0);
    }

    private static Job job(Long id, String name, BigDecimal volume, BigDecimal estimatedTime, Status status) {
        Job job = new Job();
        job.setId(id);
        job.setName(name);
        job.setVolume(volume);
        job.setEstimatedTime(estimatedTime);
        job.setStatus(status);
        job.setCreatedAt(Instant.parse("2026-09-27T14:02:00Z"));
        return job;
    }
}
