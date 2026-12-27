package com.example.jobtracker.service;

import com.example.jobtracker.Repository.JobApplicationRepository;
import com.example.jobtracker.Repository.UserRepository;
import com.example.jobtracker.model.AppUser;
import com.example.jobtracker.model.JobApplication;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class JobApplicationService {

    private final JobApplicationRepository repository;
    private final UserRepository users;

    public JobApplicationService(JobApplicationRepository repository, UserRepository users) {
        this.repository = repository;
        this.users = users;
    }

    public List<JobApplication> findAll(String email) {
        return repository.findByUserEmail(email);
    }

    public JobApplication findById(Long id, String email) {
        return repository.findByIdAndUserEmail(id, email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    public JobApplication create(JobApplication application, String email) {
        AppUser user = users.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        application.setUser(user);
        return repository.save(application);
    }

    public JobApplication update(Long id, JobApplication changes, String email) {
        JobApplication existing = findById(id, email);
        existing.setCompany(changes.getCompany());
        existing.setRole(changes.getRole());
        existing.setStatus(changes.getStatus());
        existing.setAppliedON(changes.getAppliedON());
        return repository.save(existing);
    }

    public void delete(Long id, String email) {
        repository.delete(findById(id, email));
    }
}