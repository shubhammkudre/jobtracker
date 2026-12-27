package com.example.jobtracker.Repository;

import com.example.jobtracker.model.JobApplication;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    List<JobApplication> findByUserEmail(String email);
    Optional<JobApplication> findByIdAndUserEmail(Long id, String email);
}