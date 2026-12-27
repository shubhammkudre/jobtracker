package com.example.jobtracker.controller;

import com.example.jobtracker.model.JobApplication;
import com.example.jobtracker.service.JobApplicationService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService service;

    public JobApplicationController(JobApplicationService service) {
        this.service = service;
    }

    @GetMapping
    public List<JobApplication> all(Principal principal) {
        return service.findAll(principal.getName());
    }

    @GetMapping("/{id}")
    public JobApplication one(@PathVariable("id") Long id, Principal principal) {
        return service.findById(id, principal.getName());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public JobApplication create(@Valid @RequestBody JobApplication application,
                                 Principal principal) {
        return service.create(application, principal.getName());
    }

    @PutMapping("/{id}")
    public JobApplication update(@PathVariable("id") Long id,
                                 @Valid @RequestBody JobApplication changes,
                                 Principal principal) {
        return service.update(id, changes, principal.getName());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Long id, Principal principal) {
        service.delete(id, principal.getName());
    }
}